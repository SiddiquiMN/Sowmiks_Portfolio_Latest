import { NextRequest, NextResponse } from "next/server";
import { insertContactMessage, updateMessageEmailStatus } from "@/lib/db";
import { sendContactNotification, type EmailDeliveryStatus } from "@/lib/mailer";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot field for automated bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, dbSaved: false, emailStatus: "sent" });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (2–120 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 190) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (subject.length > 200) {
    return NextResponse.json(
      { ok: false, error: "Subject must be 200 characters or fewer." },
      { status: 400 }
    );
  }

  if (message.length < 5 || message.length > 4000) {
    return NextResponse.json(
      { ok: false, error: "Please enter a message (5–4000 characters)." },
      { status: 400 }
    );
  }

  const forwarded = req.headers.get("x-forwarded-for");
  const ipAddress =
    forwarded?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || null;

  let recordId: number | null = null;
  let dbSaved = false;

  try {
    recordId = await insertContactMessage({
      name,
      email,
      subject,
      message,
      ipAddress,
    });
    dbSaved = true;
  } catch (error) {
    console.error("[Contact API] MySQL insert failed:", error);
  }

  const emailStatus: EmailDeliveryStatus = await sendContactNotification({
    name,
    email,
    subject,
    message,
    messageId: recordId,
  });

  if (dbSaved && recordId !== null) {
    try {
      await updateMessageEmailStatus(recordId, emailStatus);
    } catch (error) {
      console.error("[Contact API] Failed to update email_status:", error);
    }
  }

  if (!dbSaved && emailStatus !== "sent") {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Message delivery is temporarily unavailable. Please email siddiqui.work26@gmail.com directly.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}

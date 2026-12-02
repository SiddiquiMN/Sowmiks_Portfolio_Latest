import nodemailer from "nodemailer";

export type EmailDeliveryStatus = "sent" | "failed" | "not_configured";

function escapeHtml(raw: string): string {
  return raw
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendContactNotification(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
  messageId?: number | null;
}): Promise<EmailDeliveryStatus> {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || "siddiqui.work26@gmail.com";

  if (!smtpUser || !smtpPass) {
    console.warn(
      "[Contact Mailer] SMTP_USER or SMTP_PASS is missing. Skipping email delivery."
    );
    return "not_configured";
  }

  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT || 465);

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const subjectLine = payload.subject
    ? `[Portfolio] ${payload.subject}`
    : `[Portfolio] New message from ${payload.name}`;

  const timestamp = new Date().toLocaleString("en-BD", {
    timeZone: "Asia/Dhaka",
    dateStyle: "medium",
    timeStyle: "short",
  });

  try {
    await transporter.sendMail({
      from: `"Portfolio Uplink" <${smtpUser}>`,
      to: toEmail,
      replyTo: payload.email,
      subject: subjectLine,
      text: [
        `New portfolio message received (${timestamp} BST)`,
        payload.messageId ? `Database Record ID: #${payload.messageId}` : "",
        `From: ${payload.name} <${payload.email}>`,
        payload.subject ? `Subject: ${payload.subject}` : "",
        "",
        "Message:",
        payload.message,
      ]
        .filter(Boolean)
        .join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #070D0A; color: #F8F8F8; border: 1px solid #1E6025; padding: 24px; border-radius: 8px;">
          <p style="color: #00F815; font-family: monospace; font-size: 12px; margin: 0 0 8px;">PORTFOLIO // NEW INCOMING TRANSMISSION</p>
          <h2 style="margin: 0 0 16px; font-size: 18px; color: #F8F8F8;">Message from ${escapeHtml(payload.name)}</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 14px;">
            <tr><td style="padding: 6px 0; color: #9AA29E; width: 110px;">Sender:</td><td style="color: #F8F8F8;">${escapeHtml(payload.name)}</td></tr>
            <tr><td style="padding: 6px 0; color: #9AA29E;">Email:</td><td><a href="mailto:${escapeHtml(payload.email)}" style="color: #03E6F2;">${escapeHtml(payload.email)}</a></td></tr>
            ${payload.subject ? `<tr><td style="padding: 6px 0; color: #9AA29E;">Subject:</td><td style="color: #F8F8F8;">${escapeHtml(payload.subject)}</td></tr>` : ""}
            <tr><td style="padding: 6px 0; color: #9AA29E;">Received:</td><td style="color: #F8F8F8;">${escapeHtml(timestamp)} (Asia/Dhaka)</td></tr>
            ${payload.messageId ? `<tr><td style="padding: 6px 0; color: #9AA29E;">DB ID:</td><td style="color: #00F815;">#${payload.messageId}</td></tr>` : ""}
          </table>
          <div style="background: #010302; border: 1px solid #1E6025; padding: 14px; border-radius: 6px; white-space: pre-wrap; line-height: 1.5; color: #E4EBE7;">${escapeHtml(payload.message)}</div>
        </div>
      `,
    });
    return "sent";
  } catch (error) {
    console.error("[Contact Mailer] Failed to send email:", error);
    return "failed";
  }
}

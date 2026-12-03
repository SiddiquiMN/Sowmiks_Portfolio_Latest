import type { ReactNode } from "react";
import { FileText, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

interface SocialItem {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  icon: ReactNode;
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2A10 10 0 0 0 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.5 21.27 9.5 21V19.31C6.73 19.91 6.14 17.97 6.14 17.97C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.5 18.45 8.97 18 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.5C5.62 10.39 6 9.5 6.65 8.79C6.55 8.54 6.2 7.5 6.75 6.15C6.75 6.15 7.59 5.88 9.5 7.17C10.29 6.95 11.15 6.84 12 6.84C12.85 6.84 13.71 6.95 14.5 7.17C16.41 5.88 17.25 6.15 17.25 6.15C17.8 7.5 17.45 8.54 17.35 8.79C18 9.5 18.38 10.39 18.38 11.5C18.38 15.32 16.04 16.16 13.81 16.41C14.17 16.72 14.5 17.33 14.5 18.26V21C14.5 21.27 14.66 21.59 15.17 21.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.98 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 13.98C16.31 13.86 15.1 13.26 14.87 13.18C14.64 13.1 14.48 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.76 11.64 9.62 11.39C9.47 11.15 9.6 11.01 9.73 10.89C9.84 10.78 9.98 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.28 9.56 7.79C9.36 7.31 9.16 7.37 9 7.36C8.86 7.35 8.7 7.33 8.53 7.33Z" />
    </svg>
  );
}

export function getSocialItems(includeResume = false): SocialItem[] {
  const items: SocialItem[] = [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: portfolioData.socials.linkedin,
      external: true,
      icon: <LinkedInIcon className="h-4 w-4 shrink-0" />,
    },
    {
      id: "github",
      label: "GitHub",
      href: portfolioData.socials.github,
      external: true,
      icon: <GitHubIcon className="h-4 w-4 shrink-0" />,
    },
    {
      id: "facebook",
      label: "Facebook",
      href: portfolioData.socials.facebook,
      external: true,
      icon: <FacebookIcon className="h-4 w-4 shrink-0" />,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: portfolioData.socials.whatsapp,
      external: true,
      icon: <WhatsAppIcon className="h-4 w-4 shrink-0" />,
    },
    {
      id: "email",
      label: "Email",
      href: `mailto:${portfolioData.socials.email}`,
      external: false,
      icon: <Mail className="h-4 w-4 shrink-0" />,
    },
  ];

  if (includeResume) {
    items.push({
      id: "resume",
      label: "Resume",
      href: portfolioData.profile.resumePath,
      external: true,
      icon: <FileText className="h-4 w-4 shrink-0" />,
    });
  }

  return items;
}

export function SocialLinks({
  variant,
  includeResume = false,
}: {
  variant: "icon-circle" | "pill";
  includeResume?: boolean;
}) {
  const items = getSocialItems(includeResume);

  if (variant === "icon-circle") {
    return (
      <div className="flex flex-wrap items-center gap-2.5">
        {items.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
            aria-label={item.label}
            title={item.label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/85 bg-[#060B0F] text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/75 hover:bg-cyan-500/10 hover:text-cyan-300"
          >
            {item.icon}
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2.5">
      {items.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noreferrer" : undefined}
          className="inline-flex items-center gap-2 rounded-md border border-slate-700/85 bg-[#060B0F] px-3.5 py-2 font-sans text-sm font-medium text-slate-200 transition-all duration-200 hover:border-cyan-400/65 hover:bg-cyan-500/10 hover:text-cyan-300"
        >
          <span className="text-cyan-400">{item.icon}</span>
          <span>{item.label}</span>
        </a>
      ))}
    </div>
  );
}

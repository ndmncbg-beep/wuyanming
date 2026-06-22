import type { ReactNode } from "react";
import { SocialPlatform, socialLinks } from "@/lib/social";

const icons: Record<SocialPlatform, ReactNode> = {
  facebook: (
    <path d="M18.7 17.1h3.4l.5-4.1h-3.9v-2.6c0-1.2.3-2 2-2h2.1V4.8c-.4-.1-1.7-.2-3.1-.2-3.1 0-5.2 1.9-5.2 5.3V13H11v4.1h3.5v10.5h4.2V17.1Z" />
  ),
  instagram: (
    <path d="M16 9.6A6.4 6.4 0 1 0 16 22.4 6.4 6.4 0 0 0 16 9.6Zm0 10.5a4.1 4.1 0 1 1 0-8.2 4.1 4.1 0 0 1 0 8.2Zm8.2-10.8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM28.5 10.8c-.1-2-.6-3.8-2-5.2-1.4-1.4-3.1-1.9-5.2-2-2.1-.1-8.5-.1-10.6 0-2 .1-3.8.6-5.2 2-1.4 1.4-1.9 3.1-2 5.2-.1 2.1-.1 8.5 0 10.6.1 2 .6 3.8 2 5.2 1.4 1.4 3.1 1.9 5.2 2 2.1.1 8.5.1 10.6 0 2-.1 3.8-.6 5.2-2 1.4-1.4 1.9-3.1 2-5.2.1-2.1.1-8.5 0-10.6Zm-2.7 12.8a4.2 4.2 0 0 1-2.4 2.4c-1.7.7-5.8.5-7.4.5s-5.7.2-7.4-.5a4.2 4.2 0 0 1-2.4-2.4c-.7-1.7-.5-5.8-.5-7.4s-.2-5.7.5-7.4a4.2 4.2 0 0 1 2.4-2.4c1.7-.7 5.8-.5 7.4-.5s5.7-.2 7.4.5a4.2 4.2 0 0 1 2.4 2.4c.7 1.7.5 5.8.5 7.4s.2 5.7-.5 7.4Z" />
  ),
  linkedin: (
    <path d="M8.2 11.5H4.1v16.1h4.1V11.5ZM6.2 4.4a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8Zm21.7 14.4c0-4.3-2.3-7-5.8-7-2.4 0-3.8 1.3-4.4 2.5h-.1v-2.1h-4v15.4h4.1v-8.2c0-2.2.8-4.2 3.1-4.2 2.2 0 2.3 2.1 2.3 4.3v8.1h4.1v-8.8Z" />
  )
};

export function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <div className={`social-icons ${className}`.trim()} aria-label="Social media links">
      {socialLinks.map((item) => (
        <a
          key={item.platform}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow us on ${item.label}`}
          title={item.label}
        >
          <svg viewBox="0 0 32 32" aria-hidden="true">
            {icons[item.platform]}
          </svg>
        </a>
      ))}
    </div>
  );
}

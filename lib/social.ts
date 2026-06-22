import socialLinksConfig from "@/config/social-links.json";

export type SocialPlatform = "facebook" | "instagram" | "linkedin";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  url: string;
};

export const socialLinks = socialLinksConfig as SocialLink[];

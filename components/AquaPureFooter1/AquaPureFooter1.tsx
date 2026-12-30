"use client";
import { mapThemeUploadAssetsInData, aquaPureAsset, useAquaPureReveal } from "../../../lib/aquaPureAssets";
import { WebsiteIcon } from "../../../lib/websiteIcons";
import { getSocialPlatformIcon } from "../../../lib/socialPlatforms";

const DEFAULT_CONTENT = {
  "logoImage": "assets/logo/logo-white.svg",
  "logoAlt": "AquaPure",
  "phone": "+91 00000 00000",
  "phoneHref": "tel:+910000000000",
  "email": "info@example.com",
  "emailHref": "mailto:info@example.com",
  "address": "123 Lake View Road, Your City 000000",
  "socialLinks": [
    {
      "icon": "facebook",
      "url": "https://facebook.com"
    },
    {
      "icon": "instagram",
      "url": "https://instagram.com"
    },
    {
      "icon": "youtube",
      "url": "https://youtube.com"
    },
    {
      "icon": "linkedin",
      "url": "https://linkedin.com"
    }
  ],
  "copyright": "Copyright © 2026 AquaPure. All rights reserved."
};

export default function AquaPureFooter1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData({ ...DEFAULT_CONTENT, ...data }) as Record<string, unknown>;
  const logo = aquaPureAsset(String(data.logoImage || data.logo || ""));
  const style: Record<string, string> = { background: "var(--blue-bg)", color: "#ffffff", fontFamily: "var(--font-body)" };
  if (data.footerBackgroundType === "gradient" && data.footerBackgroundColor && data.footerGradientColor) style.background = `linear-gradient(135deg, ${data.footerBackgroundColor}, ${data.footerGradientColor})`;
  else if (typeof data.footerBackgroundColor === "string" && data.footerBackgroundColor) style.background = String(data.footerBackgroundColor);
  if (typeof data.footerTextColor === "string" && data.footerTextColor) style.color = String(data.footerTextColor);
  const rows = [
    { icon: "Phone", label: String(data.phone ?? ""), href: String(data.phoneHref ?? "") },
    { icon: "Mail", label: String(data.email ?? ""), href: String(data.emailHref ?? "") },
    { icon: "MapPin", label: String(data.address ?? ""), href: "" },
  ].filter((row) => row.label.trim().length > 0);
  const social = Array.isArray(data.socialLinks) ? (data.socialLinks as Record<string, string>[]) : [];
  const reveal = useAquaPureReveal<HTMLDivElement>(0, 28);
  return (
    <footer style={style}>
      <div ref={reveal.ref} style={reveal.style} className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-8 sm:px-8 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <img src={logo} alt={String(data.logoAlt || "AquaPure")} className="h-24 w-auto object-contain sm:h-28 lg:h-32" data-editor-media data-editor-media-type="image" data-editor-media-role="logo" data-editor-media-overlay="show" data-editor-media-src={logo} />
        <span className="hidden h-16 w-px bg-white/35 lg:block" />
        <div className="lg:min-w-[420px]">
          <ul className="space-y-3 text-sm sm:text-[15px]">
            {rows.map((row, index) => (
              <li key={index} className="flex items-center gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/80">
                  <WebsiteIcon name={row.icon} className="h-3.5 w-3.5" />
                </span>
                {row.href ? <a href={row.href}>{row.label}</a> : <span>{row.label}</span>}
              </li>
            ))}
          </ul>
          {social.length ? (
            <div className="mt-4 flex flex-wrap gap-3">
              {social.map((item, index) => {
                const iconKey = String(item.icon || item.platform || item.label || "website").trim().toLowerCase();
                const Icon = getSocialPlatformIcon(iconKey);
                const href = String(item.url || item.href || "#");
                return (
                  <a key={index} href={href} target={/^https?:/i.test(href) ? "_blank" : undefined} rel={/^https?:/i.test(href) ? "noopener noreferrer" : undefined} aria-label={iconKey} className="grid h-8 w-8 place-items-center rounded-full border border-white/50 transition-colors hover:border-white hover:bg-white/10">
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                );
              })}
            </div>
          ) : null}
          <p className="mt-6 text-xs text-white/90 sm:text-sm" data-editor-no-inline="true">
            {String(data.copyright || "Copyright © 2026. All rights reserved.").replace(/\s*[|•]?\s*Powered by Lestow\.?/gi, "").trim()}{" "}
            Powered by{" "}
            <a href="https://lestow.com/" target="_blank" rel="noopener noreferrer" className="underline" data-editor-no-inline="true">Lestow</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
(AquaPureFooter1 as typeof AquaPureFooter1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["logoImage", "logoAlt", "phone", "email", "address", "socialLinks"];
(AquaPureFooter1 as typeof AquaPureFooter1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = DEFAULT_CONTENT;

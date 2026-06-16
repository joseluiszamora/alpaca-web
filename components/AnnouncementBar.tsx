import { useTranslations } from "next-intl";

export function AnnouncementBar() {
  const t = useTranslations("Announcement");

  return (
    <div className="bg-brown px-4 py-2 text-center text-xs font-semibold tracking-wide text-cream">
      {t("text")}
    </div>
  );
}

import { site } from "@/data/site";

export function AnnouncementBar() {
  return (
    <div className="flex h-8 items-center justify-center bg-ink px-4 text-ivory">
      <p className="truncate text-micro uppercase">{site.announcement}</p>
    </div>
  );
}

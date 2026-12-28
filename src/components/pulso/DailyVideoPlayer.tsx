"use client";

import { PlayCircle } from "lucide-react";
import { useEffect, useState } from "react";
import {
  getDailyVideoForDay,
  getDayOfYear,
  type DailyVideo,
} from "@/lib/videos/daily-videos";

export function DailyVideoPlayer() {
  const [video, setVideo] = useState<DailyVideo | null>(null);

  useEffect(() => {
    const dayOfYear = getDayOfYear(new Date());
    setVideo(getDailyVideoForDay(dayOfYear));
  }, []);

  return (
    <section className="flex w-full max-w-3xl flex-col items-center">
      <div className="mb-4 flex items-center gap-2 text-emerald-100/90">
        <PlayCircle className="h-5 w-5" aria-hidden />
        <h2 className="text-sm font-semibold tracking-wide">Video del día</h2>
      </div>

      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-zinc-900 shadow-2xl shadow-emerald-950/20 ring-1 ring-white/10">
        {video ? (
          <iframe
            src={`${video.embedUrl}?rel=0&modestbranding=1`}
            title={video.title}
            className="absolute inset-0 h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <div
            className="absolute inset-0 animate-pulse bg-gradient-to-br from-zinc-800 to-zinc-900"
            aria-hidden
          />
        )}
      </div>

      {video && (
        <p className="mt-3 max-w-full text-center text-sm font-medium text-emerald-50/90">
          {video.title}
        </p>
      )}
    </section>
  );
}

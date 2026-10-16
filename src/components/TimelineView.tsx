"use client";

import React from "react";
import { Photo, FamilyMember } from "@/types/album";
import PhotoCardItem from "./PhotoCardItem";

interface TimelineViewProps {
  photos: Photo[];
  members: FamilyMember[];
  onOpenLightbox: (photo: Photo) => void;
  onFilterByMember: (memberId: string) => void;
  onToggleLike: (photoId: string | number) => void;
}

export default function TimelineView({
  photos,
  members,
  onOpenLightbox,
  onFilterByMember,
  onToggleLike,
}: TimelineViewProps) {
  // Extract unique years from photos
  const years = Array.from(
    new Set(
      photos
        .map((p) => {
          if (p.year) return p.year;
          if (p.date) {
            const parts = p.date.split("/");
            if (parts.length === 3) return parts[2];
          }
          return "2026";
        })
        .filter(Boolean)
    )
  ).sort((a, b) => Number(b) - Number(a));

  return (
    <div className="relative border-l-2 border-[#f4d5cc] dark:border-[#812e1e] ml-4 sm:ml-6 pl-6 space-y-12">
      {years.map((year) => {
        const yearItems = photos.filter((p) => {
          const y = p.year || (p.date ? p.date.split("/")[2] : "2026");
          return y === year;
        });

        return (
          <div key={year} className="relative">
            {/* Timeline Dot */}
            <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-[#bc4329] border-4 border-[#fbf8f6] dark:border-[#121215] shadow-md"></div>
            <h3 className="text-xl font-black text-[#9e351f] dark:text-[#df816b] mb-6 flex items-center gap-2">
              <span className="flex items-center gap-1.5">
                <i className="fa-solid fa-calendar-days text-sm"></i>
                Năm {year}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#faeae6] dark:bg-[#6c291d]/50 text-[#9e351f] dark:text-[#ebb2a2] font-semibold">
                {yearItems.length} khoảnh khắc
              </span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
              {yearItems.map((p) => (
                <PhotoCardItem
                  key={p.id}
                  photo={p}
                  members={members}
                  onOpenLightbox={onOpenLightbox}
                  onFilterByMember={onFilterByMember}
                  onToggleLike={onToggleLike}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import React from "react";
import { Photo, FamilyMember } from "@/types/album";
import PhotoCardItem from "./PhotoCardItem";

interface LocationViewProps {
  photos: Photo[];
  members: FamilyMember[];
  onOpenLightbox: (photo: Photo) => void;
  onFilterByMember: (memberId: string) => void;
  onToggleLike: (photoId: string | number) => void;
}

export default function LocationView({
  photos,
  members,
  onOpenLightbox,
  onFilterByMember,
  onToggleLike,
}: LocationViewProps) {
  const provinces = Array.from(
    new Set(photos.map((p) => p.province).filter(Boolean))
  ) as string[];

  return (
    <div className="space-y-12">
      {provinces.map((prov) => {
        const provItems = photos.filter((p) => p.province === prov);
        return (
          <div key={prov} className="glass-panel p-6 rounded-3xl shadow-sm">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#faeae6] dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#d0593f] text-white flex items-center justify-center">
                  <i className="fa-solid fa-map-location-dot"></i>
                </div>
                <span>{prov}</span>
              </h3>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#faeae6] dark:bg-[#6c291d]/50 text-[#9e351f] dark:text-[#ebb2a2]">
                {provItems.length} kỷ niệm
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
              {provItems.map((p) => (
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

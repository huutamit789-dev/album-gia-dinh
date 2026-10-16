"use client";

import React from "react";
import { Photo, FamilyMember } from "@/types/album";

interface PhotoCardItemProps {
  photo: Photo;
  members: FamilyMember[];
  onOpenLightbox: (photo: Photo) => void;
  onFilterByMember: (memberId: string) => void;
  onToggleLike?: (photoId: string | number) => void;
}

export default function PhotoCardItem({
  photo,
  members,
  onOpenLightbox,
  onFilterByMember,
  onToggleLike,
}: PhotoCardItemProps) {
  return (
    <div
      onClick={() => onOpenLightbox(photo)}
      className="group glass-panel rounded-2xl sm:rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1 active:scale-[0.98]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.img}
          alt={photo.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div className="absolute top-2 sm:top-3 left-2 sm:left-3 flex gap-1 sm:gap-1.5 flex-wrap max-w-[85%]">
          {photo.albumTitle && (
            <span className="bg-black/60 backdrop-blur-md text-white text-[9px] sm:text-[10px] font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full truncate max-w-[120px] sm:max-w-none">
              {photo.albumTitle}
            </span>
          )}
          {photo.event && (
            <span className="bg-[#bc4329]/85 backdrop-blur-md text-white text-[9px] sm:text-[10px] font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full">
              {photo.event}
            </span>
          )}
        </div>

        {/* Like Button on Card */}
        <div className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onToggleLike) onToggleLike(photo.id);
            }}
            className="bg-black/60 hover:bg-black/80 backdrop-blur-md text-white text-[10px] sm:text-xs px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full flex items-center gap-1 font-semibold transition active:scale-95"
            title="Thả tim"
          >
            <i
              className={`fa-solid fa-heart ${
                photo.liked ? "text-rose-500" : "text-white"
              }`}
            ></i>{" "}
            <span>{photo.likes}</span>
          </button>
        </div>
      </div>

      <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[10px] sm:text-xs text-[#bc4329] dark:text-[#df816b] font-semibold mb-1">
            <span className="flex items-center gap-1 truncate">
              <i className="fa-regular fa-calendar-days text-[9px] sm:text-xs"></i> {photo.date}
            </span>
            {photo.location && (
              <span className="hidden xs:flex items-center gap-1 truncate max-w-[90px] sm:max-w-[140px] text-slate-400 dark:text-slate-500">
                <i className="fa-solid fa-location-dot text-[9px] sm:text-xs"></i> {photo.location}
              </span>
            )}
          </div>
          <h3 className="text-xs sm:text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#bc4329] transition mb-1 sm:mb-2 line-clamp-1 sm:line-clamp-2">
            {photo.title}
          </h3>
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 line-clamp-1 sm:line-clamp-2 leading-relaxed mb-2 sm:mb-4">
            {photo.description}
          </p>
        </div>

        <div className="pt-2 sm:pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap gap-1">
            {photo.people?.slice(0, 3).map((personId) => {
              const mem = members.find((m) => m.id === personId);
              if (!mem) return null;
              return (
                <span
                  key={mem.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    onFilterByMember(mem.id);
                  }}
                  className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded-md text-[10px] sm:text-[11px] font-medium bg-white/90 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 hover:bg-[#bc4329] hover:text-white transition cursor-pointer shadow-2xs"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={mem.avatar}
                    alt={mem.name}
                    className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full object-cover"
                  />
                  <span className="truncate max-w-[60px] sm:max-w-none">{mem.name}</span>
                </span>
              );
            })}
            {photo.people && photo.people.length > 3 && (
              <span className="text-[10px] text-slate-400 self-center">
                +{photo.people.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

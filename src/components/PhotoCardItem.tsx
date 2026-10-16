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
      className="group glass-panel rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.img}
          alt={photo.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          {photo.albumTitle && (
            <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
              {photo.albumTitle}
            </span>
          )}
          {photo.event && (
            <span className="bg-[#bc4329]/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
              {photo.event}
            </span>
          )}
        </div>

        {/* Like Button on Card */}
        <div className="absolute bottom-3 right-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onToggleLike) onToggleLike(photo.id);
            }}
            className="bg-black/60 hover:bg-black/80 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-semibold transition active:scale-95"
            title="Thả tim"
          >
            <i
              className={`fa-solid fa-heart ${
                photo.liked ? "text-rose-500" : "text-white"
              }`}
            ></i>{" "}
            {photo.likes}
          </button>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-[#bc4329] dark:text-[#df816b] font-semibold mb-1">
            <span className="flex items-center gap-1.5">
              <i className="fa-regular fa-calendar-days"></i> {photo.date}
            </span>
            <span className="flex items-center gap-1 truncate max-w-[150px]">
              <i className="fa-solid fa-location-dot"></i> {photo.location}
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#bc4329] transition mb-2">
            {photo.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
            {photo.description}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {photo.people?.map((personId) => {
              const mem = members.find((m) => m.id === personId);
              if (!mem) return null;
              return (
                <span
                  key={mem.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    onFilterByMember(mem.id);
                  }}
                  className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/90 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 hover:bg-[#bc4329] hover:text-white transition cursor-pointer shadow-xs"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={mem.avatar}
                    alt={mem.name}
                    className="w-3.5 h-3.5 rounded-full object-cover"
                  />
                  <span>{mem.name}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

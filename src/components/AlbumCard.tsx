"use client";

import React from "react";
import { Album } from "@/types/album";

interface AlbumCardProps {
  album: Album;
  onOpenDetail: (album: Album) => void;
}

export default function AlbumCard({ album, onOpenDetail }: AlbumCardProps) {
  return (
    <div
      onClick={() => onOpenDetail(album)}
      className="group glass-panel rounded-2xl sm:rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1 active:scale-[0.99]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={album.cover}
          alt={album.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div className="absolute top-2.5 sm:top-3 left-2.5 sm:left-3 flex gap-1.5 sm:gap-2">
          <span className="bg-[#bc4329] text-white text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full shadow-md">
            Năm {album.year}
          </span>
          <span className="bg-black/60 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full">
            {album.province}
          </span>
        </div>
        <div className="absolute bottom-2.5 sm:bottom-3 right-2.5 sm:right-3">
          <span className="bg-black/70 backdrop-blur-md text-white text-[11px] sm:text-xs px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full flex items-center gap-1 font-semibold">
            <i className="fa-solid fa-images text-[#df816b]"></i> {album.photos.length} ảnh
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-slate-100 group-hover:text-[#bc4329] transition mb-1 sm:mb-2 line-clamp-1 sm:line-clamp-2">
            {album.title}
          </h3>
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-2 sm:mb-3">
            <i className="fa-solid fa-location-dot text-[#d0593f]"></i>{" "}
            <span className="truncate">{album.location}</span>
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed mb-3 sm:mb-4">
            {album.description}
          </p>
        </div>
        <div className="pt-3 sm:pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-[#bc4329] dark:text-[#df816b]">
          <span>Khám phá album</span>
          <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition"></i>
        </div>
      </div>
    </div>
  );
}

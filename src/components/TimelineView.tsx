"use client";

import React from "react";
import { Album } from "@/types/album";

interface TimelineViewProps {
  albums: Album[];
  onOpenDetail: (album: Album) => void;
}

export default function TimelineView({ albums, onOpenDetail }: TimelineViewProps) {
  const years = Array.from(new Set(albums.map((a) => a.year))).sort(
    (a, b) => Number(b) - Number(a)
  );

  return (
    <div className="relative border-l-2 border-[#f4d5cc] dark:border-[#812e1e] ml-4 sm:ml-6 pl-6 space-y-12">
      {years.map((year) => {
        const yearAlbums = albums.filter((a) => a.year === year);
        return (
          <div key={year} className="relative">
            <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-[#bc4329] border-4 border-[#fbf8f6] dark:border-[#121215] shadow-md"></div>
            <h3 className="text-xl font-black text-[#9e351f] dark:text-[#df816b] mb-6 flex items-center gap-2">
              <span className="flex items-center gap-1.5">
                <i className="fa-solid fa-calendar-days text-sm"></i>
                Năm {year}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#faeae6] dark:bg-[#6c291d]/50 text-[#9e351f] dark:text-[#ebb2a2] font-semibold">
                {yearAlbums.length} sự kiện
              </span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {yearAlbums.map((alb) => (
                <div
                  key={alb.id}
                  onClick={() => onOpenDetail(alb)}
                  className="group glass-panel rounded-3xl p-5 shadow-sm hover:shadow-lg cursor-pointer transition flex gap-4 items-center"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={alb.cover}
                    alt={alb.title}
                    className="w-24 h-24 rounded-2xl object-cover shrink-0 group-hover:scale-105 transition"
                  />
                  <div>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#faeae6] dark:bg-[#6c291d]/50 text-[#9e351f] dark:text-[#ebb2a2]">
                      {alb.province}
                    </span>
                    <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#bc4329] transition mt-1">
                      {alb.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                      <i className="fa-solid fa-images"></i> {alb.photos.length} hình ảnh
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

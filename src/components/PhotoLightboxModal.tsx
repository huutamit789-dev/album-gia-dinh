"use client";

import React, { useState, useEffect } from "react";
import { Photo, FamilyMember } from "@/types/album";
import { Copy, Check, ChevronLeft, ChevronRight } from "lucide-react";

interface PhotoLightboxModalProps {
  photo: Photo | null;
  photos: Photo[];
  members: FamilyMember[];
  onClose: () => void;
  onSelectPhoto: (p: Photo) => void;
  onToggleLike: (photoId: string | number) => void;
  onFilterByMember: (memberId: string) => void;
}

export default function PhotoLightboxModal({
  photo,
  photos,
  members,
  onClose,
  onSelectPhoto,
  onToggleLike,
  onFilterByMember,
}: PhotoLightboxModalProps) {
  const [copied, setCopied] = useState(false);

  const currentIndex = photo
    ? photos.findIndex((p) => String(p.id) === String(photo.id))
    : -1;

  const handlePrev = () => {
    if (photos.length <= 1) return;
    const nextIdx = currentIndex > 0 ? currentIndex - 1 : photos.length - 1;
    onSelectPhoto(photos[nextIdx]);
  };

  const handleNext = () => {
    if (photos.length <= 1) return;
    const nextIdx = currentIndex < photos.length - 1 ? currentIndex + 1 : 0;
    onSelectPhoto(photos[nextIdx]);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!photo) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  if (!photo) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(photo.img);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      {/* Navigation Arrows */}
      {photos.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition z-50 backdrop-blur-md items-center justify-center"
            title="Ảnh trước (Mũi tên trái)"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition z-50 backdrop-blur-md items-center justify-center"
            title="Ảnh kế tiếp (Mũi tên phải)"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col md:flex-row border border-slate-200 dark:border-slate-800 relative z-40">
        {/* Left Side: Large Image */}
        <div className="md:w-3/5 bg-slate-950 flex items-center justify-center relative min-h-[300px] md:min-h-[500px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo.img}
            alt={photo.title}
            className="max-h-[75vh] max-w-full object-contain"
          />
          <button
            onClick={onClose}
            className="absolute top-4 left-4 md:hidden bg-black/50 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/70 transition"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Right Side: Details */}
        <div className="md:w-2/5 p-6 flex flex-col justify-between overflow-y-auto max-h-[90vh]">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 bg-[#faeae6] dark:bg-[#6c291d]/50 text-[#812e1e] dark:text-[#ebb2a2] rounded-full">
                {photo.albumTitle || photo.event || "Khoảnh khắc"}
              </span>
              <button
                onClick={onClose}
                className="hidden md:flex text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 w-8 h-8 rounded-full items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <i className="fa-solid fa-xmark text-lg"></i>
              </button>
            </div>

            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
              {photo.title}
            </h3>

            <div className="space-y-1 mb-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <i className="fa-regular fa-calendar-days text-[#d0593f]"></i>{" "}
                <span>{photo.date}</span>
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <i className="fa-solid fa-location-dot text-[#d0593f]"></i>{" "}
                <span>{photo.location}</span>
              </p>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
              {photo.description}
            </p>

            {/* People Tagged in Photo */}
            {photo.people && photo.people.length > 0 && (
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <i className="fa-solid fa-user-tag text-[#d0593f]"></i> Thành viên xuất hiện:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {photo.people.map((personId) => {
                    const mem = members.find((m) => m.id === personId);
                    if (!mem) return null;
                    return (
                      <div
                        key={mem.id}
                        onClick={() => {
                          onClose();
                          onFilterByMember(mem.id);
                        }}
                        className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 hover:bg-[#bc4329] hover:text-white text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-xl cursor-pointer transition text-xs font-semibold shadow-xs"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={mem.avatar}
                          alt={mem.name}
                          className="w-5 h-5 rounded-full object-cover"
                        />
                        <span>{mem.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 flex-wrap">
            <button
              onClick={() => onToggleLike(photo.id)}
              className="flex-1 flex items-center justify-center gap-2 bg-[#fdf6f4] dark:bg-[#6c291d]/30 hover:bg-[#faeae6] text-[#bc4329] dark:text-[#df816b] font-semibold py-2.5 rounded-xl text-sm transition border border-[#f4d5cc] dark:border-[#812e1e]/50"
            >
              <i
                className={`fa-solid fa-heart ${
                  photo.liked ? "text-rose-500" : "text-slate-400"
                }`}
              ></i>{" "}
              <span>{photo.likes}</span> Thả tim
            </button>

            <button
              onClick={handleCopy}
              className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs flex items-center gap-1.5 transition"
              title="Sao chép link ảnh"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Đã chép</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Chép link</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="px-5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium py-2.5 rounded-xl text-sm transition"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

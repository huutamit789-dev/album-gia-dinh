"use client";

import React, { useEffect, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  Copy,
  Check,
  Trash2,
  Calendar,
  HardDrive,
  Maximize2,
  ExternalLink,
} from "lucide-react";
import { PhotoItem } from "@/types/image";
import { formatBytes, formatDate } from "@/lib/utils";

interface LightboxModalProps {
  image: PhotoItem | null;
  images: PhotoItem[];
  onClose: () => void;
  onSelectImage: (img: PhotoItem) => void;
  onDelete: (id: string) => void;
}

export default function LightboxModal({
  image,
  images,
  onClose,
  onSelectImage,
  onDelete,
}: LightboxModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!image) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  if (!image) return null;

  const currentIndex = images.findIndex((img) => img.id === image.id);

  const handlePrev = () => {
    if (currentIndex > 0) {
      onSelectImage(images[currentIndex - 1]);
    } else {
      onSelectImage(images[images.length - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < images.length - 1) {
      onSelectImage(images[currentIndex + 1]);
    } else {
      onSelectImage(images[0]);
    }
  };

  const handleCopyLink = () => {
    const fullUrl = image.url.startsWith("http")
      ? image.url
      : window.location.origin + image.url;
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
      {/* Top Bar Actions */}
      <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between z-20 bg-gradient-to-b from-black/80 to-transparent">
        <div className="text-white text-sm font-medium truncate max-w-md">
          {image.name}
          <span className="text-xs text-slate-400 ml-2">
            ({currentIndex + 1} / {images.length})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyLink}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition text-xs flex items-center gap-1.5"
            title="Sao chép liên kết"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400">Đã chép link</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Chép link</span>
              </>
            )}
          </button>

          <a
            href={image.url}
            target="_blank"
            rel="noreferrer"
            download={image.name}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition text-xs flex items-center gap-1.5"
            title="Mở tab mới"
          >
            <ExternalLink className="w-4 h-4" />
          </a>

          <button
            onClick={() => {
              if (confirm("Bạn có chắc chắn muốn xóa ảnh này?")) {
                onDelete(image.id);
                onClose();
              }
            }}
            className="p-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-400 transition text-xs flex items-center gap-1.5"
            title="Xóa ảnh"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition ml-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Navigation Arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition z-20 backdrop-blur-md"
            title="Ảnh trước (Mũi tên trái)"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition z-20 backdrop-blur-md"
            title="Ảnh tiếp theo (Mũi tên phải)"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Main Image Container */}
      <div className="relative w-full h-full flex items-center justify-center p-4 md:p-16">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.url}
          alt={image.name}
          className="max-h-[82vh] max-w-[90vw] object-contain rounded-lg shadow-2xl select-none"
        />
      </div>

      {/* Bottom Info Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300 z-20">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="flex items-center gap-1.5">
            <HardDrive className="w-3.5 h-3.5 text-blue-400" />
            {formatBytes(image.size)}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            {formatDate(image.createdAt)}
          </span>
          {image.storageType && (
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
                image.storageType === "cloudinary"
                  ? "bg-purple-500/20 text-purple-300"
                  : "bg-amber-500/20 text-amber-300"
              }`}
            >
              {image.storageType === "cloudinary" ? "☁️ Cloudinary" : "💾 Local Storage"}
            </span>
          )}
        </div>

        {image.tags && image.tags.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            {image.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 bg-slate-800 text-slate-300 rounded-lg text-xs"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

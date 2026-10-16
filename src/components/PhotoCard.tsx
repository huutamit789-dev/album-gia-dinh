"use client";

import React, { useState } from "react";
import { Eye, Copy, Check, Trash2, Tag, HardDrive } from "lucide-react";
import { PhotoItem } from "@/types/image";
import { formatBytes } from "@/lib/utils";

interface PhotoCardProps {
  photo: PhotoItem;
  onPreview: (photo: PhotoItem) => void;
  onDelete: (id: string) => void;
}

export default function PhotoCard({ photo, onPreview, onDelete }: PhotoCardProps) {
  const [copied, setCopied] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    const fullUrl = photo.url.startsWith("http")
      ? photo.url
      : window.location.origin + photo.url;
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Bạn có muốn xóa ảnh "${photo.name}" không?`)) {
      setIsDeleting(true);
      await onDelete(photo.id);
    }
  };

  return (
    <div
      onClick={() => onPreview(photo)}
      className="group relative bg-slate-900/80 border border-slate-800/80 hover:border-slate-700 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl cursor-pointer flex flex-col"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.url}
          alt={photo.name}
          loading="lazy"
          className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-200 flex items-center justify-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPreview(photo);
            }}
            className="p-2.5 rounded-full bg-white/20 hover:bg-white text-slate-100 hover:text-black backdrop-blur-md transition"
            title="Xem toàn màn hình"
          >
            <Eye className="w-4 h-4" />
          </button>

          <button
            onClick={handleCopy}
            className="p-2.5 rounded-full bg-white/20 hover:bg-white text-slate-100 hover:text-black backdrop-blur-md transition"
            title="Sao chép link ảnh"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          </button>

          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-2.5 rounded-full bg-red-500/30 hover:bg-red-500 text-red-200 hover:text-white backdrop-blur-md transition"
            title="Xóa ảnh"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Storage Badge */}
        <div className="absolute top-2.5 left-2.5">
          <span
            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold tracking-wide uppercase backdrop-blur-md ${
              photo.storageType === "cloudinary"
                ? "bg-purple-900/60 text-purple-200 border border-purple-500/30"
                : "bg-slate-900/70 text-slate-300 border border-slate-700/50"
            }`}
          >
            {photo.storageType === "cloudinary" ? "Cloud" : "Local"}
          </span>
        </div>
      </div>

      {/* Card Info */}
      <div className="p-3.5 flex flex-col justify-between flex-grow">
        <div>
          <h3 className="font-medium text-sm text-slate-200 truncate" title={photo.name}>
            {photo.name}
          </h3>

          <div className="flex items-center justify-between text-xs text-slate-400 mt-1.5">
            <span className="flex items-center gap-1">
              <HardDrive className="w-3 h-3 text-slate-500" />
              {formatBytes(photo.size)}
            </span>
            <span className="text-[11px] text-slate-500">
              {new Date(photo.createdAt).toLocaleDateString("vi-VN")}
            </span>
          </div>
        </div>

        {/* Tags */}
        {photo.tags && photo.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2.5">
            {photo.tags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-md flex items-center gap-0.5"
              >
                <Tag className="w-2.5 h-2.5 text-slate-500" />
                {tag}
              </span>
            ))}
            {photo.tags.length > 3 && (
              <span className="text-[10px] text-slate-500 self-center">
                +{photo.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

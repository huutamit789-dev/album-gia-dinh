"use client";

import React, { useState, useRef, useEffect } from "react";
import { Album, FamilyMember } from "@/types/album";
import { UploadCloud, Loader2, Image as ImageIcon } from "lucide-react";

interface AddAlbumPhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  albums: Album[];
  members: FamilyMember[];
  initialAlbumId?: string | number | null;
  onAlbumCreated: (album: Album) => void;
  onPhotoAdded: (albumId: string | number, photo: any) => void;
}

export default function AddAlbumPhotoModal({
  isOpen,
  onClose,
  albums,
  members,
  initialAlbumId,
  onAlbumCreated,
  onPhotoAdded,
}: AddAlbumPhotoModalProps) {
  const [activeTab, setActiveTab] = useState<"album" | "photo">("album");

  // Album Form state
  const [albumTitle, setAlbumTitle] = useState("");
  const [albumYear, setAlbumYear] = useState("2026");
  const [albumProvince, setAlbumProvince] = useState("");
  const [albumLocation, setAlbumLocation] = useState("");
  const [albumCover, setAlbumCover] = useState("");
  const [albumDesc, setAlbumDesc] = useState("");

  // Photo Form state
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>(
    initialAlbumId ? String(initialAlbumId) : albums[0]?.id ? String(albums[0].id) : ""
  );
  const [photoTitle, setPhotoTitle] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [photoLocation, setPhotoLocation] = useState("");
  const [photoDesc, setPhotoDesc] = useState("");
  const [taggedMembers, setTaggedMembers] = useState<string[]>(["huu_tam", "tu_tu"]);

  // Uploading state
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const photoFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialAlbumId) {
      setSelectedAlbumId(String(initialAlbumId));
      setActiveTab("photo");
    } else if (albums.length > 0 && !selectedAlbumId) {
      setSelectedAlbumId(String(albums[0].id));
    }
  }, [initialAlbumId, albums, selectedAlbumId]);

  if (!isOpen) return null;

  // File upload handler
  const handleFileUpload = async (file: File, target: "cover" | "photo") => {
    try {
      setIsUploading(true);
      const formData = new FormData();
      formData.append("file", file);
      formData.append("tags", "Gia Đình, Sự Kiện");

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Tải ảnh thất bại");
      }

      if (target === "cover") {
        setAlbumCover(data.image.url);
      } else {
        setPhotoUrl(data.image.url);
      }
    } catch (err) {
      alert("Lỗi upload: " + (err as Error).message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleCreateAlbum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!albumTitle || !albumCover) {
      alert("Vui lòng điền đủ tên album và ảnh bìa");
      return;
    }

    try {
      setIsUploading(true);
      const res = await fetch("/api/albums", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_album",
          title: albumTitle,
          year: albumYear,
          province: albumProvince || "Tây Ninh",
          location: albumLocation,
          cover: albumCover,
          description: albumDesc,
        }),
      });

      const data = await res.json();
      if (data.success) {
        onAlbumCreated(data.album);
        onClose();
        // Reset
        setAlbumTitle("");
        setAlbumCover("");
        setAlbumDesc("");
      } else {
        alert(data.error || "Không thể tạo album");
      }
    } catch (err) {
      alert("Lỗi tạo album: " + (err as Error).message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAlbumId || !photoTitle || !photoUrl) {
      alert("Vui lòng chọn album, điền tiêu đề và chọn/dán ảnh");
      return;
    }

    try {
      setIsUploading(true);
      const res = await fetch("/api/albums", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add_photo",
          albumId: selectedAlbumId,
          title: photoTitle,
          img: photoUrl,
          location: photoLocation,
          description: photoDesc,
          people: taggedMembers,
        }),
      });

      const data = await res.json();
      if (data.success) {
        onPhotoAdded(selectedAlbumId, data.photo);
        onClose();
        // Reset
        setPhotoTitle("");
        setPhotoUrl("");
        setPhotoDesc("");
      } else {
        alert(data.error || "Không thể thêm ảnh");
      }
    } catch (err) {
      alert("Lỗi thêm ảnh: " + (err as Error).message);
    } finally {
      setIsUploading(false);
    }
  };

  const toggleMemberTag = (id: string) => {
    setTaggedMembers((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <i className="fa-solid fa-circle-plus text-[#d0593f]"></i>{" "}
            Thêm Album Sự Kiện hoặc Hình Ảnh Mới
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        {/* Tab Switch inside Modal */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl mb-5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab("album")}
            className={`flex-1 py-2 rounded-lg transition ${
              activeTab === "album"
                ? "bg-white dark:bg-slate-700 text-[#bc4329] shadow-xs"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            Tạo Album Mới
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("photo")}
            className={`flex-1 py-2 rounded-lg transition ${
              activeTab === "photo"
                ? "bg-white dark:bg-slate-700 text-[#bc4329] shadow-xs"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            Thêm Ảnh Vào Album
          </button>
        </div>

        {/* Form 1: Add Album */}
        {activeTab === "album" ? (
          <form onSubmit={handleCreateAlbum} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Tên Album Sự Kiện
              </label>
              <input
                type="text"
                required
                value={albumTitle}
                onChange={(e) => setAlbumTitle(e.target.value)}
                placeholder="Ví dụ: Đám cưới Hữu Tâm & Tú Tú, Tết Bính Thân..."
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#d0593f] text-slate-800 dark:text-slate-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Năm diễn ra
                </label>
                <input
                  type="number"
                  required
                  value={albumYear}
                  onChange={(e) => setAlbumYear(e.target.value)}
                  min="1990"
                  max="2035"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#d0593f] text-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Tỉnh thành / Khu vực
                </label>
                <input
                  type="text"
                  required
                  value={albumProvince}
                  onChange={(e) => setAlbumProvince(e.target.value)}
                  placeholder="Ví dụ: Tây Ninh, TP.HCM, Lâm Đồng..."
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#d0593f] text-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Địa điểm chi tiết (Nhà ai / Sảnh nào)
              </label>
              <input
                type="text"
                required
                value={albumLocation}
                onChange={(e) => setAlbumLocation(e.target.value)}
                placeholder="Ví dụ: Tư gia Nhà Trai (Tây Ninh) hoặc Sảnh Diamond Palace..."
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#d0593f] text-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Ảnh Bìa Album (Chọn file từ máy hoặc dán Link URL)
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  required
                  value={albumCover}
                  onChange={(e) => setAlbumCover(e.target.value)}
                  placeholder="https://images.unsplash.com/... hoặc bấm tải lên"
                  className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#d0593f] text-slate-800 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5"
                >
                  <UploadCloud className="w-4 h-4 text-[#d0593f]" />
                  <span>Chọn ảnh</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleFileUpload(e.target.files[0], "cover");
                    }
                  }}
                  className="hidden"
                />
              </div>
              {albumCover && (
                <div className="mt-2 relative h-28 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={albumCover}
                    alt="Preview cover"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Mô tả sự kiện
              </label>
              <textarea
                rows={3}
                value={albumDesc}
                onChange={(e) => setAlbumDesc(e.target.value)}
                placeholder="Chia sẻ câu chuyện hoặc ý nghĩa của sự kiện này..."
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#d0593f] text-slate-800 dark:text-slate-100"
              />
            </div>

            <button
              type="submit"
              disabled={isUploading}
              className="w-full bg-gradient-to-r from-[#bc4329] to-[#d0593f] hover:from-[#9e351f] text-white font-medium py-3 rounded-xl text-sm shadow-lg shadow-[#bc4329]/25 transition flex items-center justify-center gap-2"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Đang xử lý...
                </>
              ) : (
                "Tạo Album Sự Kiện Mới"
              )}
            </button>
          </form>
        ) : (
          /* Form 2: Add Photo */
          <form onSubmit={handleAddPhoto} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Chọn Album Sự Kiện
              </label>
              <select
                value={selectedAlbumId}
                onChange={(e) => setSelectedAlbumId(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#d0593f] text-slate-800 dark:text-slate-100"
              >
                {albums.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.title} ({a.year})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Tiêu đề bức ảnh
              </label>
              <input
                type="text"
                required
                value={photoTitle}
                onChange={(e) => setPhotoTitle(e.target.value)}
                placeholder="Ví dụ: Trao nhẫn cưới, Nâng ly chúc mừng..."
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#d0593f] text-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Hình Ảnh (Chọn file tải lên hoặc dán URL)
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  required
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/... hoặc chọn file"
                  className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#d0593f] text-slate-800 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={() => photoFileInputRef.current?.click()}
                  className="px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5"
                >
                  <UploadCloud className="w-4 h-4 text-[#d0593f]" />
                  <span>Tải ảnh</span>
                </button>
                <input
                  ref={photoFileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleFileUpload(e.target.files[0], "photo");
                    }
                  }}
                  className="hidden"
                />
              </div>
              {photoUrl && (
                <div className="mt-2 relative h-36 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photoUrl}
                    alt="Preview photo"
                    className="w-full h-full object-contain bg-black/40"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Thành viên / Nhân vật xuất hiện trong ảnh
              </label>
              <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 max-h-36 overflow-y-auto">
                {members.map((m) => (
                  <label
                    key={m.id}
                    className="flex items-center space-x-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer hover:bg-white dark:hover:bg-slate-700 p-1.5 rounded-lg transition"
                  >
                    <input
                      type="checkbox"
                      checked={taggedMembers.includes(m.id)}
                      onChange={() => toggleMemberTag(m.id)}
                      className="rounded text-[#bc4329] focus:ring-[#d0593f]"
                    />
                    <span>{m.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Cảm xúc / Ghi chú
              </label>
              <textarea
                rows={2}
                value={photoDesc}
                onChange={(e) => setPhotoDesc(e.target.value)}
                placeholder="Khoảnh khắc này thật xúc động..."
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#d0593f] text-slate-800 dark:text-slate-100"
              />
            </div>

            <button
              type="submit"
              disabled={isUploading}
              className="w-full bg-gradient-to-r from-[#bc4329] to-[#d0593f] hover:from-[#9e351f] text-white font-medium py-3 rounded-xl text-sm shadow-lg shadow-[#bc4329]/25 transition flex items-center justify-center gap-2"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Đang lưu...
                </>
              ) : (
                "Lưu Hình Ảnh Vào Album"
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

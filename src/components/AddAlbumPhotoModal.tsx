"use client";

import React, { useState, useRef, useEffect } from "react";
import { Album, FamilyMember } from "@/types/album";
import {
  UploadCloud,
  Loader2,
  FileArchive,
  Image as ImageIcon,
  CheckCircle2,
  X,
  FileCheck,
} from "lucide-react";
import JSZip from "jszip";

interface PendingImage {
  id: string;
  name: string;
  file: File;
  preview: string;
}

interface AddAlbumPhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  albums: Album[];
  members: FamilyMember[];
  initialAlbumId?: string | number | null;
  onAlbumCreated: (album: Album) => void;
  onPhotoAdded: (albumId: string | number, photo: any) => void;
  onPhotosBulkAdded?: (albumId: string | number, photos: any[]) => void;
}

export default function AddAlbumPhotoModal({
  isOpen,
  onClose,
  albums,
  members,
  initialAlbumId,
  onAlbumCreated,
  onPhotoAdded,
  onPhotosBulkAdded,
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
  const [uploadMode, setUploadMode] = useState<"single" | "bulk">("bulk");

  // Single photo fields
  const [singlePhotoTitle, setSinglePhotoTitle] = useState("");
  const [singlePhotoUrl, setSinglePhotoUrl] = useState("");
  const [photoLocation, setPhotoLocation] = useState("");
  const [photoDesc, setPhotoDesc] = useState("");
  const [taggedMembers, setTaggedMembers] = useState<string[]>(["huu_tam", "tu_tu"]);

  // Bulk / ZIP upload fields
  const [pendingImages, setPendingImages] = useState<PendingImage[]>([]);
  const [isExtractingZip, setIsExtractingZip] = useState(false);
  const [zipFileName, setZipFileName] = useState<string | null>(null);

  // Upload progress
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ current: number; total: number } | null>(
    null
  );

  const fileInputRef = useRef<HTMLInputElement>(null);
  const singleFileInputRef = useRef<HTMLInputElement>(null);
  const bulkFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialAlbumId) {
      setSelectedAlbumId(String(initialAlbumId));
      setActiveTab("photo");
    } else if (albums.length > 0 && !selectedAlbumId) {
      setSelectedAlbumId(String(albums[0].id));
    }
  }, [initialAlbumId, albums, selectedAlbumId]);

  if (!isOpen) return null;

  // Handle single file upload for album cover or single photo
  const handleSingleFileUpload = async (file: File, target: "cover" | "single_photo") => {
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
        setSinglePhotoUrl(data.image.url);
        if (!singlePhotoTitle) {
          const cleanName = file.name.substring(0, file.name.lastIndexOf(".")) || file.name;
          setSinglePhotoTitle(cleanName);
        }
      }
    } catch (err) {
      alert("Lỗi upload: " + (err as Error).message);
    } finally {
      setIsUploading(false);
    }
  };

  // Handle ZIP extraction
  const handleZipFile = async (zipFile: File) => {
    try {
      setIsExtractingZip(true);
      setZipFileName(zipFile.name);
      const zip = new JSZip();
      const content = await zip.loadAsync(zipFile);
      const extracted: PendingImage[] = [];

      const imageExtensions = [".jpg", ".jpeg", ".png", ".webp", ".gif"];

      for (const [relativePath, zipEntry] of Object.entries(content.files)) {
        if (zipEntry.dir) continue;
        if (relativePath.includes("__MACOSX") || relativePath.startsWith(".")) continue;

        const lower = zipEntry.name.toLowerCase();
        const isImg = imageExtensions.some((ext) => lower.endsWith(ext));
        if (!isImg) continue;

        const blob = await zipEntry.async("blob");
        const cleanName = zipEntry.name.split("/").pop() || zipEntry.name;
        const fileObj = new File([blob], cleanName, { type: blob.type || "image/jpeg" });
        const preview = URL.createObjectURL(fileObj);

        extracted.push({
          id: Math.random().toString(36).substring(2, 9),
          name: cleanName,
          file: fileObj,
          preview,
        });
      }

      if (extracted.length === 0) {
        alert("Không tìm thấy tệp hình ảnh (JPG, PNG, WEBP) nào trong file nén này.");
        setZipFileName(null);
        return;
      }

      setPendingImages((prev) => [...prev, ...extracted]);
    } catch (err) {
      alert("Không thể giải nén file ZIP: " + (err as Error).message);
      setZipFileName(null);
    } finally {
      setIsExtractingZip(false);
    }
  };

  // Handle files selection in Bulk mode
  const handleBulkFilesSelect = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.name.toLowerCase().endsWith(".zip")) {
        handleZipFile(file);
      } else if (file.type.startsWith("image/")) {
        const preview = URL.createObjectURL(file);
        setPendingImages((prev) => [
          ...prev,
          {
            id: Math.random().toString(36).substring(2, 9),
            name: file.name,
            file,
            preview,
          },
        ]);
      }
    }
  };

  const removePendingImage = (id: string) => {
    setPendingImages((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.preview);
      return prev.filter((item) => item.id !== id);
    });
  };

  const clearAllPending = () => {
    pendingImages.forEach((img) => URL.revokeObjectURL(img.preview));
    setPendingImages([]);
    setZipFileName(null);
  };

  // Submit Album Creation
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

  // Submit Single Photo
  const handleSinglePhotoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAlbumId || !singlePhotoTitle || !singlePhotoUrl) {
      alert("Vui lòng chọn album, điền tiêu đề và ảnh");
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
          title: singlePhotoTitle,
          img: singlePhotoUrl,
          location: photoLocation,
          description: photoDesc,
          people: taggedMembers,
        }),
      });

      const data = await res.json();
      if (data.success) {
        onPhotoAdded(selectedAlbumId, data.photo);
        onClose();
        setSinglePhotoTitle("");
        setSinglePhotoUrl("");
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

  // Submit Bulk / ZIP Photos
  const handleBulkPhotosSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAlbumId) {
      alert("Vui lòng chọn Album sự kiện");
      return;
    }
    if (pendingImages.length === 0) {
      alert("Vui lòng chọn hoặc kéo thả ít nhất 1 ảnh hoặc file ZIP");
      return;
    }

    try {
      setIsUploading(true);
      setUploadProgress({ current: 0, total: pendingImages.length });

      const uploadedList: { title: string; img: string; description?: string; people: string[] }[] =
        [];

      // Upload each image sequentially or in batch
      for (let i = 0; i < pendingImages.length; i++) {
        const item = pendingImages[i];
        setUploadProgress({ current: i + 1, total: pendingImages.length });

        const formData = new FormData();
        formData.append("file", item.file);
        formData.append("tags", "Gia Đình, Sự Kiện, Bulk");

        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const uploadResult = await res.json();

        if (uploadResult.success && uploadResult.image) {
          const cleanTitle =
            item.name.substring(0, item.name.lastIndexOf(".")) || item.name;
          uploadedList.push({
            title: cleanTitle,
            img: uploadResult.image.url,
            description: photoDesc || "Khoảnh khắc kỷ niệm sự kiện.",
            people: taggedMembers,
          });
        }
      }

      if (uploadedList.length === 0) {
        throw new Error("Không có ảnh nào được tải lên thành công");
      }

      // Add to album in batch
      const bulkRes = await fetch("/api/albums", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add_photos_bulk",
          albumId: selectedAlbumId,
          photosList: uploadedList,
        }),
      });

      const bulkData = await bulkRes.json();
      if (bulkData.success) {
        if (onPhotosBulkAdded) {
          onPhotosBulkAdded(selectedAlbumId, bulkData.photos);
        } else {
          bulkData.photos.forEach((p: any) => onPhotoAdded(selectedAlbumId, p));
        }
        clearAllPending();
        onClose();
      } else {
        alert(bulkData.error || "Lỗi lưu vào album");
      }
    } catch (err) {
      alert("Lỗi khi tải hàng loạt: " + (err as Error).message);
    } finally {
      setIsUploading(false);
      setUploadProgress(null);
    }
  };

  const toggleMemberTag = (id: string) => {
    setTaggedMembers((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl max-w-2xl w-full p-4 sm:p-6 shadow-2xl relative max-h-[94vh] sm:max-h-[92vh] overflow-y-auto border border-slate-200 dark:border-slate-800">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <i className="fa-solid fa-circle-plus text-[#d0593f]"></i>{" "}
            <span>Thêm Album & Ảnh Mới</span>
          </h3>
          <button
            onClick={onClose}
            disabled={isUploading}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition disabled:opacity-50"
          >
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        {/* Tab Switch inside Modal */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl mb-4 sm:mb-5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab("album")}
            className={`flex-1 py-2 rounded-lg transition text-center ${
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
            className={`flex-1 py-2 rounded-lg transition text-center ${
              activeTab === "photo"
                ? "bg-white dark:bg-slate-700 text-[#bc4329] shadow-xs"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            Thêm Ảnh (Hỗ trợ ZIP)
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
                placeholder="Ví dụ: Đám cưới Hữu Tâm & Tú Tú, Tết Bính Ngọ..."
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
                placeholder="Ví dụ: Tư gia Nhà Trai (Tây Ninh) hoặc Sảnh Diamond..."
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#d0593f] text-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Ảnh Bìa Album (Chọn ảnh hoặc dán URL)
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  required
                  value={albumCover}
                  onChange={(e) => setAlbumCover(e.target.value)}
                  placeholder="https://images.unsplash.com/... hoặc bấm chọn file"
                  className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#d0593f] text-slate-800 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5"
                >
                  <UploadCloud className="w-4 h-4 text-[#d0593f]" />
                  <span>Chọn file</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleSingleFileUpload(e.target.files[0], "cover");
                    }
                  }}
                  className="hidden"
                />
              </div>
              {albumCover && (
                <div className="mt-2 relative h-28 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={albumCover} alt="Cover preview" className="w-full h-full object-cover" />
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
          /* Form 2: Add Photos into Album (Bulk & Zip Mode) */
          <div className="space-y-4">
            {/* Album Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Chọn Album Sự Kiện Đích
              </label>
              <select
                value={selectedAlbumId}
                onChange={(e) => setSelectedAlbumId(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#d0593f] text-slate-800 dark:text-slate-100"
              >
                {albums.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.title} ({a.year}) - {a.province}
                  </option>
                ))}
              </select>
            </div>

            {/* Sub-mode switcher: Bulk Upload (Multiple / ZIP) vs Single Photo */}
            <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setUploadMode("bulk")}
                className={`flex-1 py-1.5 rounded-lg transition flex items-center justify-center gap-1.5 ${
                  uploadMode === "bulk"
                    ? "bg-[#bc4329] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                <FileArchive className="w-3.5 h-3.5" />
                Upload Hàng Loạt & Giải Nén ZIP
              </button>
              <button
                type="button"
                onClick={() => setUploadMode("single")}
                className={`flex-1 py-1.5 rounded-lg transition flex items-center justify-center gap-1.5 ${
                  uploadMode === "single"
                    ? "bg-[#bc4329] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                Thêm 1 Ảnh Đơn Lẻ
              </button>
            </div>

            {uploadMode === "bulk" ? (
              /* Bulk / ZIP Form */
              <form onSubmit={handleBulkPhotosSubmit} className="space-y-4">
                {/* Drag and Drop Zone */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (e.dataTransfer.files) {
                      handleBulkFilesSelect(e.dataTransfer.files);
                    }
                  }}
                  onClick={() => bulkFileInputRef.current?.click()}
                  className="border-2 border-dashed border-[#ebb2a2] dark:border-slate-700 hover:border-[#bc4329] bg-[#fdf6f4]/60 dark:bg-slate-800/40 rounded-2xl p-6 text-center cursor-pointer transition flex flex-col items-center justify-center gap-2 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#faeae6] dark:bg-slate-700 text-[#bc4329] flex items-center justify-center group-hover:scale-105 transition">
                    <FileArchive className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      Kéo thả <span className="text-[#bc4329]">File .ZIP</span> hoặc{" "}
                      <span className="text-[#bc4329]">nhiều ảnh</span> vào đây
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Tự động giải nén file nén ZIP và gom tất cả ảnh vào hàng đợi
                    </p>
                  </div>
                  <input
                    ref={bulkFileInputRef}
                    type="file"
                    multiple
                    accept="image/*,.zip"
                    onChange={(e) => handleBulkFilesSelect(e.target.files)}
                    className="hidden"
                  />
                </div>

                {/* Extracting Indicator */}
                {isExtractingZip && (
                  <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl text-xs text-blue-400 flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                    <span>Đang giải nén file {zipFileName}... Vui lòng đợi trong giây lát.</span>
                  </div>
                )}

                {/* Pending Images Queue List */}
                {pendingImages.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                      <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        Đã sẵn sàng {pendingImages.length} bức ảnh
                        {zipFileName ? ` (từ ${zipFileName})` : ""}
                      </span>
                      <button
                        type="button"
                        onClick={clearAllPending}
                        className="text-xs text-red-500 hover:underline"
                      >
                        Xóa tất cả
                      </button>
                    </div>

                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-48 overflow-y-auto p-2 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700">
                      {pendingImages.map((img) => (
                        <div
                          key={img.id}
                          className="relative aspect-square rounded-xl overflow-hidden group bg-slate-900 border border-slate-200 dark:border-slate-700"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={img.preview}
                            alt={img.name}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removePendingImage(img.id)}
                            className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                          >
                            <X className="w-3 h-3" />
                          </button>
                          <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[9px] text-white truncate px-1 text-center">
                            {img.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tagged members for all bulk images */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Gắn thẻ thành viên xuất hiện trong đợt ảnh này
                  </label>
                  <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 max-h-32 overflow-y-auto">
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

                {/* Notes */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Ghi chú chung cho loạt ảnh
                  </label>
                  <input
                    type="text"
                    value={photoDesc}
                    onChange={(e) => setPhotoDesc(e.target.value)}
                    placeholder="Khoảnh khắc đáng nhớ trong ngày trọng đại..."
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-[#d0593f]"
                  />
                </div>

                {/* Progress bar during bulk upload */}
                {isUploading && uploadProgress && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <span>
                        Đang tải lên {uploadProgress.current} / {uploadProgress.total} ảnh...
                      </span>
                      <span>
                        {Math.round((uploadProgress.current / uploadProgress.total) * 100)}%
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#bc4329] to-[#d0593f] transition-all duration-300 rounded-full"
                        style={{
                          width: `${(uploadProgress.current / uploadProgress.total) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Bulk Submit Button */}
                <button
                  type="submit"
                  disabled={isUploading || pendingImages.length === 0}
                  className="w-full bg-gradient-to-r from-[#bc4329] to-[#d0593f] hover:from-[#9e351f] text-white font-medium py-3 rounded-xl text-sm shadow-lg shadow-[#bc4329]/25 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Đang xử lý tải lên...
                    </>
                  ) : (
                    <>
                      <UploadCloud className="w-4 h-4" />
                      Bắt đầu tải lên {pendingImages.length > 0 ? `${pendingImages.length} ảnh` : ""} vào Album
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Single Photo Form */
              <form onSubmit={handleSinglePhotoSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Tiêu đề bức ảnh
                  </label>
                  <input
                    type="text"
                    required
                    value={singlePhotoTitle}
                    onChange={(e) => setSinglePhotoTitle(e.target.value)}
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
                      value={singlePhotoUrl}
                      onChange={(e) => setSinglePhotoUrl(e.target.value)}
                      placeholder="https://images.unsplash.com/... hoặc chọn file"
                      className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#d0593f] text-slate-800 dark:text-slate-100"
                    />
                    <button
                      type="button"
                      onClick={() => singleFileInputRef.current?.click()}
                      className="px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5"
                    >
                      <UploadCloud className="w-4 h-4 text-[#d0593f]" />
                      <span>Chọn file</span>
                    </button>
                    <input
                      ref={singleFileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleSingleFileUpload(e.target.files[0], "single_photo");
                        }
                      }}
                      className="hidden"
                    />
                  </div>
                  {singlePhotoUrl && (
                    <div className="mt-2 relative h-36 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={singlePhotoUrl}
                        alt="Preview"
                        className="w-full h-full object-contain bg-black/40"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Thành viên xuất hiện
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
                    Ghi chú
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
        )}
      </div>
    </div>
  );
}

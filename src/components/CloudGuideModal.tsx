"use client";

import React, { useState } from "react";
import { X, Check, Copy, Cloud, Rocket, HardDrive, ExternalLink } from "lucide-react";

interface CloudGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CloudGuideModal({ isOpen, onClose }: CloudGuideModalProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const envSample = `CLOUDINARY_CLOUD_NAME=ten_cloud_cua_ban
CLOUDINARY_API_KEY=ma_api_key_cua_ban
CLOUDINARY_API_SECRET=ma_api_secret_cua_ban`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
            <Cloud className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Hướng Dẫn Kết Nối Cloud & Deploy Miễn Phí</h2>
            <p className="text-sm text-slate-400">
              Lưu trữ vĩnh viễn, không lo mất ảnh khi tắt server
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Step 1 */}
          <div className="border border-slate-800 bg-slate-950/60 p-4 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-2 font-semibold text-emerald-400 text-sm">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-xs">
                  1
                </span>
                Đăng ký Cloudinary miễn phí (~25GB lưu trữ)
              </span>
              <a
                href="https://cloudinary.com/users/register_free"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-blue-400 hover:underline flex items-center gap-1"
              >
                Mở Cloudinary <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <p className="text-sm text-slate-400">
              Đăng ký tài khoản miễn phí bằng Google hoặc Email. Tại trang **Dashboard**, bạn sẽ thấy 3 thông số:
              <br />
              <code className="text-emerald-300">Cloud Name</code>,{" "}
              <code className="text-emerald-300">API Key</code>, và{" "}
              <code className="text-emerald-300">API Secret</code>.
            </p>
          </div>

          {/* Step 2 */}
          <div className="border border-slate-800 bg-slate-950/60 p-4 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-2 font-semibold text-blue-400 text-sm">
                <span className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-xs">
                  2
                </span>
                Thêm thông số vào file .env.local
              </span>
              <button
                onClick={() => handleCopy(envSample, "env")}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1 bg-slate-800 px-2 py-1 rounded"
              >
                {copiedKey === "env" ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" /> Đã sao chép
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" /> Sao chép mẫu
                  </>
                )}
              </button>
            </div>
            <p className="text-sm text-slate-400 mb-2">
              Tạo file <code className="text-yellow-300">.env.local</code> ở thư mục gốc của project và dán vào:
            </p>
            <pre className="p-3 bg-slate-900 border border-slate-800 text-xs rounded-lg text-slate-300 font-mono overflow-x-auto">
              {envSample}
            </pre>
          </div>

          {/* Step 3 */}
          <div className="border border-slate-800 bg-slate-950/60 p-4 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-2 font-semibold text-purple-400 text-sm">
                <span className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-xs">
                  3
                </span>
                Deploy lên Vercel (Miễn phí 100%)
              </span>
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-blue-400 hover:underline flex items-center gap-1"
              >
                Mở Vercel <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <ol className="list-decimal list-inside text-sm text-slate-400 space-y-1">
              <li>Đẩy mã nguồn dự án này lên **GitHub** cá nhân của bạn.</li>
              <li>Vào **Vercel.com**, đăng nhập bằng GitHub $\rightarrow$ Chọn **Add New Project**.</li>
              <li>Chọn repository vừa tải lên.</li>
              <li>Tại mục **Environment Variables**, thêm 3 biến môi trường Cloudinary ở bước 2.</li>
              <li>Bấm **Deploy** $\rightarrow$ Sau 1 phút, bạn sẽ có link website hoạt động 24/7 toàn cầu!</li>
            </ol>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 font-medium rounded-xl text-sm transition"
          >
            Đã hiểu, đóng hướng dẫn
          </button>
        </div>
      </div>
    </div>
  );
}

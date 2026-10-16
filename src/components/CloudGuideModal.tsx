"use client";

import React, { useState } from "react";
import { X, Check, Copy, Database, Cloud, ExternalLink, Sparkles } from "lucide-react";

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

  const envSample = `NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Tùy chọn nếu muốn dùng thêm Cloudinary lưu ảnh lớn
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 text-slate-100 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3.5 mb-6">
          <div className="p-3 bg-[#d0593f]/20 text-[#df816b] rounded-2xl">
            <Database className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Hướng Dẫn Kết Nối Database & Deploy Free</h2>
            <p className="text-xs text-slate-400">
              Lưu trữ vĩnh viễn trên Supabase PostgreSQL & đưa web lên Vercel miễn phí 100%
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {/* Step 1: Supabase DB */}
          <div className="border border-slate-800 bg-slate-950/60 p-4 rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-2 font-bold text-emerald-400 text-sm">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-xs">
                  1
                </span>
                Tạo Database Supabase Miễn Phí (500MB)
              </span>
              <a
                href="https://supabase.com"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-blue-400 hover:underline flex items-center gap-1"
              >
                Mở Supabase <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <ol className="list-decimal list-inside text-xs text-slate-400 space-y-1.5 leading-relaxed">
              <li>
                Đăng ký tài khoản miễn phí tại <strong>supabase.com</strong> $\rightarrow$ Bấm <strong>New Project</strong> (chọn Region: <em>Singapore</em>).
              </li>
              <li>
                Vào mục <strong>SQL Editor</strong> ở thanh menu bên trái.
              </li>
              <li>
                Mở file <code className="text-[#df816b]">supabase/schema.sql</code> có sẵn trong dự án này, copy toàn bộ dán vào và bấm <strong>RUN</strong>. Toàn bộ bảng dữ liệu và ảnh mẫu sẽ được tự động tạo xong ngay lập tức!
              </li>
              <li>
                Vào <strong>Project Settings $\rightarrow$ API</strong> để lấy 2 thông số: <code className="text-emerald-300">Project URL</code> và <code className="text-emerald-300">anon public key</code>.
              </li>
            </ol>
          </div>

          {/* Step 2: Environment Variables */}
          <div className="border border-slate-800 bg-slate-950/60 p-4 rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-2 font-bold text-blue-400 text-sm">
                <span className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-xs">
                  2
                </span>
                Tạo file .env.local trên máy
              </span>
              <button
                onClick={() => handleCopy(envSample, "env")}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1 bg-slate-800 px-2.5 py-1 rounded-lg transition"
              >
                {copiedKey === "env" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Đã sao chép
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Sao chép mẫu
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-slate-400 mb-2">
              Tạo file <code className="text-yellow-300">.env.local</code> ở thư mục gốc của project và điền giá trị của bạn:
            </p>
            <pre className="p-3 bg-slate-900 border border-slate-800 text-[11px] rounded-xl text-slate-300 font-mono overflow-x-auto">
              {envSample}
            </pre>
          </div>

          {/* Step 3: Deploy to Vercel */}
          <div className="border border-slate-800 bg-slate-950/60 p-4 rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-2 font-bold text-purple-400 text-sm">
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
            <ol className="list-decimal list-inside text-xs text-slate-400 space-y-1.5 leading-relaxed">
              <li>Đẩy mã nguồn lên <strong>GitHub</strong> cá nhân của bạn.</li>
              <li>Vào <strong>Vercel.com</strong>, đăng nhập bằng GitHub $\rightarrow$ Chọn <strong>Add New Project</strong> $\rightarrow$ Chọn repository này.</li>
              <li>
                Tại phần <strong>Environment Variables</strong>, dán <code className="text-emerald-300">NEXT_PUBLIC_SUPABASE_URL</code> và <code className="text-emerald-300">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>.
              </li>
              <li>Bấm <strong>Deploy</strong> $\rightarrow$ Sau 1 phút, trang web sẽ chạy 24/7 với Database thật trên internet!</li>
            </ol>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-gradient-to-r from-[#bc4329] to-[#d0593f] hover:from-[#9e351f] font-medium rounded-xl text-xs sm:text-sm text-white shadow-lg shadow-[#bc4329]/25 transition"
          >
            Đã hiểu, đóng hướng dẫn
          </button>
        </div>
      </div>
    </div>
  );
}

# 📸 PhotoVault - Website Lưu Trữ & Trưng Bày Ảnh Đám Mây (100% Free)

Dự án website lưu trữ, quản lý và trưng bày ảnh dung lượng lớn, xây dựng bằng **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, và **Cloudinary** (hoặc Local Storage).

---

## 🌟 Tính Năng Nổi Bật

- 🚀 **Fullstack trong một dự án:** Frontend và Backend API routes chạy chung trong Next.js, không cần cấu hình server riêng.
- ☁️ **Lưu trữ ảnh Cloud miễn phí:** Tích hợp Cloudinary với gói Free ~25GB (tối ưu hóa, resize và nén ảnh tự động).
- 💾 **Chế độ Thử nghiệm Cục bộ (Local Fallback):** Bạn có thể tải ảnh lên thử ngay trên máy mà chưa cần tạo tài khoản Cloudinary.
- ⚡ **Giao diện hiện đại & mượt mà:**
  - Kéo thả hoặc duyệt file để tải ảnh lên (Drag & Drop upload).
  - Phân loại ảnh theo Thẻ (Tags) & Tìm kiếm tức thì (Instant Search).
  - Xem ảnh toàn màn hình (Lightbox) với phím mũi tên chuyển ảnh mượt mà.
  - Sao chép link ảnh trực tiếp chỉ với 1 click.
  - Thống kê dung lượng bộ nhớ đã sử dụng.
- 🌐 **Deploy miễn phí 100%:** Dễ dàng đưa lên **Vercel** chỉ với 1 cú click.

---

## 🛠️ Hướng Dẫn Chạy Trên Máy Cục Bộ (Local)

### 1. Cài đặt các thư viện (nếu chưa cài)
```bash
npm install
```

### 2. Chạy môi trường phát triển
```bash
npm run dev
```
Mở trình duyệt truy cập: [http://localhost:3000](http://localhost:3000)

---

## ☁️ Kết Nối Cloudinary (Lưu Ảnh Đám Mây Vĩnh Viễn)

1. Đăng ký tài khoản miễn phí tại: [https://cloudinary.com](https://cloudinary.com)
2. Vào **Dashboard**, sao chép 3 giá trị: `Cloud Name`, `API Key`, và `API Secret`.
3. Tạo file `.env.local` ở thư mục gốc của dự án:
```env
CLOUDINARY_CLOUD_NAME=ten_cloud_cua_ban
CLOUDINARY_API_KEY=ma_api_key_cua_ban
CLOUDINARY_API_SECRET=ma_api_secret_cua_ban
```
4. Khởi động lại `npm run dev`. Lúc này website sẽ chuyển sang trạng thái: **☁️ Cloudinary Active (25GB)**!

---

## 🚀 Hướng Dẫn Deploy Lên Vercel (Miễn Phí 100%)

1. **Đẩy mã nguồn lên GitHub:**
   ```bash
   git add .
   git commit -m "feat: complete photovault application"
   git push origin main
   ```
2. **Đăng nhập vào Vercel:**
   - Truy cập [https://vercel.com](https://vercel.com) và đăng nhập bằng tài khoản GitHub.
3. **Import Project:**
   - Chọn **Add New Project** $\rightarrow$ Chọn repository GitHub này.
4. **Cấu hình Environment Variables:**
   - Thêm 3 biến môi trường:
     - `CLOUDINARY_CLOUD_NAME`
     - `CLOUDINARY_API_KEY`
     - `CLOUDINARY_API_SECRET`
5. **Bấm "Deploy":**
   - Vercel sẽ tự động build và cấp cho bạn một domain HTTPS miễn phí trọn đời (ví dụ: `my-photo-vault.vercel.app`).

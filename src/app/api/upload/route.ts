import { NextResponse } from "next/server";
import { uploadToStorage } from "@/lib/storage";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const tagsRaw = formData.get("tags") as string | null;

    if (!file) {
      return NextResponse.json(
        { success: false, error: "Vui lòng chọn file ảnh để tải lên" },
        { status: 400 }
      );
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { success: false, error: "File phải có định dạng hình ảnh hợp lệ (JPG, PNG, WebP, GIF...)" },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const tags = tagsRaw
      ? tagsRaw
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

    const uploaded = await uploadToStorage(buffer, file.name, tags);

    return NextResponse.json({
      success: true,
      image: uploaded,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message || "Lỗi khi tải ảnh lên server" },
      { status: 500 }
    );
  }
}

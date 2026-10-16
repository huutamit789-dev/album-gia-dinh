import { NextResponse } from "next/server";
import { getImages, isCloudConfigured } from "@/lib/storage";

export async function GET() {
  try {
    const images = getImages();
    return NextResponse.json({
      success: true,
      images,
      isCloud: isCloudConfigured(),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}

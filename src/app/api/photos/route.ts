import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const photosDir = path.join(process.cwd(), "public", "photos");
  try {
    if (!fs.existsSync(photosDir)) {
      return NextResponse.json({ photos: [] });
    }
    const files = fs
      .readdirSync(photosDir)
      .filter((f) => /\.(jpe?g|png|webp|gif)$/i.test(f));
    const photos = files.map((file) => ({
      name: file,
      url: `/photos/${encodeURIComponent(file)}`,
    }));
    return NextResponse.json({ photos });
  } catch {
    return NextResponse.json({ photos: [] });
  }
}

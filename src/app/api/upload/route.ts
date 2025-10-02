import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const POST = async (req: NextRequest) => {
  const formData = await req.formData();
  const file = formData.get("file") as unknown as File;
  const type = formData.get("type") as string; // "images" ou "videos"

  if (!file || !type) {
    return NextResponse.json({ error: "Fichier ou type manquant" }, { status: 400 });
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const uploadDir = path.join(process.cwd(), "public", type);
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const filePath = path.join(uploadDir, file.name);
  fs.writeFileSync(filePath, buffer);

  return NextResponse.json({ url: `/${type}/${file.name}` });
};

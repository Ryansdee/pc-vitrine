import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { PC } from "@/app/types";

export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();
    const newPC: PC = body;

    const pcsFilePath = path.join(process.cwd(), "src", "data", "pcs.json");
    const pcsData = JSON.parse(fs.readFileSync(pcsFilePath, "utf-8")) as PC[];

    // Ajouter le nouveau PC
    pcsData.push(newPC);

    // Réécrire le fichier JSON
    fs.writeFileSync(pcsFilePath, JSON.stringify(pcsData, null, 2), "utf-8");

    return NextResponse.json({ success: true, pc: newPC });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Impossible d'ajouter la configuration" }, { status: 500 });
  }
};

export const DELETE = async (req: NextRequest) => {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "ID manquant" }, { status: 400 });

    const pcsFilePath = path.join(process.cwd(), "src", "data", "pcs.json");
    const pcsData = JSON.parse(fs.readFileSync(pcsFilePath, "utf-8")) as PC[];

    const newData = pcsData.filter((pc) => pc.id !== id);

    fs.writeFileSync(pcsFilePath, JSON.stringify(newData, null, 2), "utf-8");

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Impossible de supprimer la configuration" }, { status: 500 });
  }
};
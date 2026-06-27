import { NextResponse } from "next/server";
import { extractPdfText } from "../lib/pdf";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const file = formData.get("resume") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No resume uploaded." },
        { status: 400 }
      );
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json(
        { error: "Only PDF files are supported." },
        { status: 400 }
      );
    }

    const buffer = await file.arrayBuffer();

    const resumeText = await extractPdfText(buffer);

    return NextResponse.json({
      success: true,
      fileName: file.name,
      resumeText,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to process resume.",
      },
      {
        status: 500,
      }
    );
  }
}
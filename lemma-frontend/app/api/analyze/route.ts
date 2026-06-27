import { NextResponse } from "next/server";
import { analyzeWithGroq } from "../lib/groq";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { resumeText, jobDescription } = body;

    if (!resumeText || !jobDescription) {
      return NextResponse.json(
        {
          error: "Resume text and Job Description are required.",
        },
        { status: 400 }
      );
    }

    const result = await analyzeWithGroq(
      resumeText,
      jobDescription
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Analysis failed.",
      },
      {
        status: 500,
      }
    );
  }
}
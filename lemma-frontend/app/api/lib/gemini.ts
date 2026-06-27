import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

type Analysis = {
  atsScore: number;
  skillMatch: number;
  strengths: string[];
  missingSkills: string[];
  suggestions: string[];
  interviewQuestions: string[];
  coverLetter: string;
};

export async function analyzeWithGemini(
  resume: string,
  jobDescription: string
): Promise<Analysis> {
  const prompt = `
You are an expert ATS Resume Analyzer.

Compare the resume with the job description.

Resume:
${resume}

Job Description:
${jobDescription}

Return ONLY valid JSON.

{
  "atsScore": 92,
  "skillMatch": 88,
  "strengths": ["Strong Java skills"],
  "missingSkills": ["Docker","AWS"],
  "suggestions": ["Add Docker project"],
  "interviewQuestions": [
    "Tell me about yourself.",
    "Explain one of your projects."
  ],
  "coverLetter":"Write a professional cover letter."
}
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = response.text ?? "";

    console.log("Gemini Response:");
    console.log(text);

    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(cleaned);

    return {
      atsScore: Number(parsed.atsScore) || 0,
      skillMatch: Number(parsed.skillMatch) || 0,
      strengths: Array.isArray(parsed.strengths)
        ? parsed.strengths
        : [],
      missingSkills: Array.isArray(parsed.missingSkills)
        ? parsed.missingSkills
        : [],
      suggestions: Array.isArray(parsed.suggestions)
        ? parsed.suggestions
        : [],
      interviewQuestions: Array.isArray(parsed.interviewQuestions)
        ? parsed.interviewQuestions
        : [],
      coverLetter:
        typeof parsed.coverLetter === "string"
          ? parsed.coverLetter
          : "",
    };
  } catch (error) {
    console.error("Gemini Error:", error);

    return {
      atsScore: 0,
      skillMatch: 0,
      strengths: [],
      missingSkills: [],
      suggestions: [],
      interviewQuestions: [],
      coverLetter: "",
    };
  }
}
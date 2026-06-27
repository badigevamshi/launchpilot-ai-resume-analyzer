import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export type Analysis = {
  atsScore: number;
  skillMatch: number;
  strengths: string[];
  missingSkills: string[];
  suggestions: string[];
  interviewQuestions: string[];
  coverLetter: string;
};

export async function analyzeWithGroq(
  resume: string,
  jobDescription: string
): Promise<Analysis> {
  const prompt = `
You are an expert ATS Resume Analyzer.

Analyze the resume against the job description.

Resume:
${resume}

Job Description:
${jobDescription}

Return ONLY valid JSON in this exact format:

{
  "atsScore": 92,
  "skillMatch": 88,
  "strengths": [
    "Strong Java skills"
  ],
  "missingSkills": [
    "Docker",
    "AWS"
  ],
  "suggestions": [
    "Add Docker project"
  ],
  "interviewQuestions": [
    "Tell me about yourself."
  ],
  "coverLetter": "Professional cover letter..."
}
`;

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.3,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const text =
      completion.choices[0]?.message?.content || "{}";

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
    console.error(error);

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
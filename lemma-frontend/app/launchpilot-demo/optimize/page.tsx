"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Analysis = {
  atsScore: number;
  skillMatch: number;
  strengths: string[];
  missingSkills: string[];
  suggestions: string[];
  interviewQuestions: string[];
  coverLetter: string;
};

export default function OptimizePage() {
  const router = useRouter();

  const [analysis, setAnalysis] = useState<Analysis>({
    atsScore: 0,
    skillMatch: 0,
    strengths: [],
    missingSkills: [],
    suggestions: [],
    interviewQuestions: [],
    coverLetter: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("analysis");

    if (saved) {
      setAnalysis(JSON.parse(saved));
    }
  }, []);

  const improvedScore = Math.min((analysis.atsScore || 0) + 8, 100);

 const missingSkills = Array.isArray(analysis.missingSkills)
  ? analysis.missingSkills
  : [];

const keywords = [
  ...missingSkills,
  "Leadership",
  "Teamwork",
  "Communication",
  "Problem Solving",
  "REST APIs",
  "Cloud Computing",
];

  return (
    <main className="min-h-screen bg-slate-100 p-10">

      <div className="mx-auto max-w-7xl">

        <h1 className="text-5xl font-bold">
          🚀 Resume Optimizer
        </h1>

        <p className="mt-3 text-lg text-gray-600">
          AI recommendations to improve your resume and ATS score.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl bg-white p-6 shadow-lg">

            <h2 className="text-lg font-semibold">
              Current ATS Score
            </h2>

            <p className="mt-5 text-5xl font-bold text-red-500">
              {analysis.atsScore}%
            </p>

          </div>

          <div className="rounded-2xl bg-white p-6 shadow-lg">

            <h2 className="text-lg font-semibold">
              Optimized ATS Score
            </h2>

            <p className="mt-5 text-5xl font-bold text-green-600">
              {improvedScore}%
            </p>

          </div>

          <div className="rounded-2xl bg-white p-6 shadow-lg">

            <h2 className="text-lg font-semibold">
              Skill Match
            </h2>

            <p className="mt-5 text-5xl font-bold text-blue-600">
              {analysis.skillMatch}%
            </p>

          </div>

        </div>

        <div className="mt-10 rounded-2xl bg-white p-8 shadow-lg">

          <h2 className="text-2xl font-bold">
            ✨ Improved Professional Summary
          </h2>

          <div className="mt-5 rounded-xl bg-slate-50 p-6 leading-8">

            Motivated Software Engineer with strong experience in
            Java, Python, React, Next.js, SQL and Data Structures.
            Passionate about building scalable web applications,
            solving real-world problems, and contributing to
            high-impact engineering teams. Strong analytical,
            problem-solving and collaborative skills with hands-on
            experience in AI-powered applications.

          </div>

        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">

          <div className="rounded-2xl bg-white p-8 shadow-lg">

            <h2 className="text-2xl font-bold">
              🔥 Skills to Add
            </h2>

            <div className="mt-6 flex flex-wrap gap-3">

              {missingSkills.map((skill, index) => (
                <span
                  key={index}
                  className="rounded-full bg-red-100 px-4 py-2 font-semibold text-red-700"
                >
                  {skill}
                </span>
              ))}

            </div>

          </div>

          <div className="rounded-2xl bg-white p-8 shadow-lg">

            <h2 className="text-2xl font-bold">
              🎯 ATS Keywords
            </h2>

            <div className="mt-6 flex flex-wrap gap-3">

              {keywords.map((keyword, index) => (
                <span
                  key={index}
                  className="rounded-full bg-green-100 px-4 py-2 font-semibold text-green-700"
                >
                  {keyword}
                </span>
              ))}

            </div>

          </div>

        </div>

        <div className="mt-10 rounded-2xl bg-white p-8 shadow-lg">

          <h2 className="text-2xl font-bold">
            💡 AI Resume Suggestions
          </h2>

          <div className="mt-6 space-y-4">

            {analysis.suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="rounded-xl border border-blue-200 bg-blue-50 p-5"
              >
                {suggestion}
              </div>
            ))}

          </div>

        </div>

        <div className="mt-10 rounded-2xl bg-white p-8 shadow-lg">

          <h2 className="text-2xl font-bold">
            📌 Recommended Resume Improvements
          </h2>

          <ul className="mt-6 space-y-4 list-disc pl-6">

            <li>Add measurable project achievements.</li>
            <li>Include GitHub and Portfolio links.</li>
            <li>Add cloud technologies if applicable.</li>
            <li>Improve project descriptions with impact metrics.</li>
            <li>Include more ATS-friendly keywords.</li>
            <li>Highlight leadership and teamwork experience.</li>

          </ul>

        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">

          <button
            onClick={() => navigator.clipboard.writeText(analysis.coverLetter)}
            className="rounded-xl bg-black py-4 text-lg font-semibold text-white hover:bg-gray-800"
          >
            📋 Copy Cover Letter
          </button>

          <button
            onClick={() => router.push("/launchpilot-demo/interview")}
            className="rounded-xl bg-blue-600 py-4 text-lg font-semibold text-white hover:bg-blue-700"
          >
            🎤 Continue to Interview Coach
          </button>

        </div>

      </div>

    </main>
  );
}
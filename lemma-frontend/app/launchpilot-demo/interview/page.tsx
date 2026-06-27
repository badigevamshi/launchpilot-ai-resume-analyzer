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

export default function InterviewPage() {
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

  const [currentQuestion, setCurrentQuestion] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("analysis");

    if (saved) {
      setAnalysis(JSON.parse(saved));
    }
  }, []);

  const nextQuestion = () => {
    if (
      currentQuestion <
      analysis.interviewQuestions.length - 1
    ) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 p-10">

      <div className="mx-auto max-w-5xl">

        <h1 className="text-5xl font-bold">
          🎤 AI Interview Coach
        </h1>

        <p className="mt-3 text-lg text-gray-600">
          Practice interview questions generated specifically for your resume.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl bg-white p-6 shadow-lg">

            <h2 className="text-lg font-semibold">
              ATS Score
            </h2>

            <p className="mt-5 text-5xl font-bold text-green-600">
              {analysis.atsScore}%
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

          <div className="rounded-2xl bg-white p-6 shadow-lg">

            <h2 className="text-lg font-semibold">
              Questions
            </h2>

            <p className="mt-5 text-5xl font-bold text-purple-600">
              {analysis.interviewQuestions.length}
            </p>

          </div>

        </div>

        <div className="mt-10 rounded-2xl bg-white p-8 shadow-lg">

          <h2 className="text-2xl font-bold">
            Question {currentQuestion + 1}
          </h2>

          <div className="mt-6 rounded-xl bg-slate-50 p-6 text-xl leading-8">

            {analysis.interviewQuestions.length > 0
              ? analysis.interviewQuestions[currentQuestion]
              : "No interview questions generated."}

          </div>

        </div>

        <div className="mt-10 rounded-2xl bg-white p-8 shadow-lg">

          <h2 className="text-2xl font-bold">
            💡 Interview Tips
          </h2>

          <ul className="mt-6 space-y-4 list-disc pl-6">

            <li>Explain your thought process clearly.</li>
            <li>Support answers with real project examples.</li>
            <li>Mention measurable achievements whenever possible.</li>
            <li>Use the STAR method for behavioral questions.</li>
            <li>Stay confident and communicate clearly.</li>

          </ul>

        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          <button
            onClick={previousQuestion}
            className="rounded-xl bg-gray-800 py-4 text-lg font-semibold text-white hover:bg-gray-900"
          >
            ⬅ Previous Question
          </button>

          <button
            onClick={nextQuestion}
            className="rounded-xl bg-blue-600 py-4 text-lg font-semibold text-white hover:bg-blue-700"
          >
            Next Question ➜
          </button>

        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          <button
            onClick={() => router.push("/launchpilot-demo/results")}
            className="rounded-xl bg-green-600 py-4 text-lg font-semibold text-white hover:bg-green-700"
          >
            📊 Back to Results
          </button>

          <button
            onClick={() => router.push("/launchpilot-demo")}
            className="rounded-xl bg-black py-4 text-lg font-semibold text-white hover:bg-gray-800"
          >
            🏠 Dashboard
          </button>

        </div>

      </div>

    </main>
  );
}
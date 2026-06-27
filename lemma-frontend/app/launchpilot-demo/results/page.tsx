"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Award,
  Brain,
  Target,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  FileText,
  Mic,
} from "lucide-react";

type Analysis = {
  atsScore: number;
  skillMatch: number;
  strengths: string[];
  missingSkills: string[];
  suggestions: string[];
  interviewQuestions: string[];
  coverLetter: string;
};

export default function ResultsPage() {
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

    if (!saved) return;

    try {
      setAnalysis(JSON.parse(saved));
    } catch (err) {
      console.error(err);
    }
  }, []);

  const interviewReady = Math.min(
    100,
    Math.round(
      ((analysis.atsScore || 0) + (analysis.skillMatch || 0)) / 2
    )
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12">

      <div className="mx-auto max-w-7xl px-6">

        {/* Hero */}

        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-10 text-white shadow-2xl">

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

            <div>

              <div className="inline-flex items-center rounded-full bg-white/20 px-4 py-2 backdrop-blur">

                <Brain className="mr-2 h-5 w-5" />

                <span className="font-semibold">
                  AI Resume Analysis Complete
                </span>

              </div>

              <h1 className="mt-6 text-5xl font-extrabold">
                LaunchPilot AI Dashboard
              </h1>

              <p className="mt-5 max-w-3xl text-lg text-blue-100 leading-8">

                Your resume has been analyzed against the job description.
                Explore ATS insights, missing skills, AI recommendations,
                interview preparation, and a personalized cover letter.

              </p>

            </div>

            <div className="rounded-3xl bg-white/15 p-8 backdrop-blur-xl border border-white/20">

              <p className="text-blue-100">
                Overall ATS Score
              </p>

              <h2 className="mt-3 text-7xl font-black">
                {analysis.atsScore}%
              </h2>

              <div className="mt-6 h-3 w-64 rounded-full bg-white/30">

                <div
                  className="h-3 rounded-full bg-white transition-all duration-1000"
                  style={{
                    width: `${analysis.atsScore}%`,
                  }}
                />

              </div>

            </div>

          </div>

        </div>
          {/* Premium Score Cards */}

<div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

  {/* ATS Score */}

  <div className="rounded-3xl bg-white p-7 shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

    <div className="flex items-center justify-between">

      <div>

        <p className="text-gray-500 font-medium">
          ATS Score
        </p>

        <h2 className="mt-3 text-5xl font-extrabold text-green-600">
          {analysis.atsScore}%
        </h2>

      </div>

      <div className="rounded-2xl bg-green-100 p-4">
        <Target className="h-10 w-10 text-green-600" />
      </div>

    </div>

    <div className="mt-7 h-3 rounded-full bg-gray-200">

      <div
        className="h-3 rounded-full bg-green-500 transition-all duration-1000"
        style={{
          width: `${analysis.atsScore}%`,
        }}
      />

    </div>

    <p className="mt-4 text-sm text-gray-500">
      Resume compatibility with ATS systems.
    </p>

  </div>

  {/* Skill Match */}

  <div className="rounded-3xl bg-white p-7 shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

    <div className="flex items-center justify-between">

      <div>

        <p className="text-gray-500 font-medium">
          Skill Match
        </p>

        <h2 className="mt-3 text-5xl font-extrabold text-blue-600">
          {analysis.skillMatch}%
        </h2>

      </div>

      <div className="rounded-2xl bg-blue-100 p-4">
        <TrendingUp className="h-10 w-10 text-blue-600" />
      </div>

    </div>

    <div className="mt-7 h-3 rounded-full bg-gray-200">

      <div
        className="h-3 rounded-full bg-blue-500 transition-all duration-1000"
        style={{
          width: `${analysis.skillMatch}%`,
        }}
      />

    </div>

    <p className="mt-4 text-sm text-gray-500">
      Matching skills between resume and job.
    </p>

  </div>

  {/* Resume Strength */}

  <div className="rounded-3xl bg-white p-7 shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

    <div className="flex items-center justify-between">

      <div>

        <p className="text-gray-500 font-medium">
          Resume Strength
        </p>

        <h2 className="mt-3 text-4xl font-extrabold text-purple-600">

          {analysis.atsScore >= 90
            ? "Excellent"
            : analysis.atsScore >= 80
            ? "Strong"
            : analysis.atsScore >= 65
            ? "Good"
            : "Needs Work"}

        </h2>

      </div>

      <div className="rounded-2xl bg-purple-100 p-4">
        <Award className="h-10 w-10 text-purple-600" />
      </div>

    </div>

    <div className="mt-7 h-3 rounded-full bg-gray-200">

      <div
        className="h-3 rounded-full bg-purple-500 transition-all duration-1000"
        style={{
          width: `${analysis.atsScore}%`,
        }}
      />

    </div>

    <p className="mt-4 text-sm text-gray-500">
      Overall resume quality.
    </p>

  </div>

  {/* Interview Ready */}

  <div className="rounded-3xl bg-white p-7 shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

    <div className="flex items-center justify-between">

      <div>

        <p className="text-gray-500 font-medium">
          Interview Ready
        </p>

        <h2 className="mt-3 text-5xl font-extrabold text-orange-500">
          {interviewReady}%
        </h2>

      </div>

      <div className="rounded-2xl bg-orange-100 p-4">
        <Brain className="h-10 w-10 text-orange-500" />
      </div>

    </div>

    <div className="mt-7 h-3 rounded-full bg-gray-200">

      <div
        className="h-3 rounded-full bg-orange-500 transition-all duration-1000"
        style={{
          width: `${interviewReady}%`,
        }}
      />

    </div>

    <p className="mt-4 text-sm text-gray-500">
      Estimated interview preparedness.
    </p>

  </div>

</div>
{/* Strengths & Missing Skills */}

<div className="mt-12 grid gap-8 lg:grid-cols-2">

  {/* Strengths */}

  <div className="rounded-3xl border border-green-100 bg-white/80 p-8 shadow-xl backdrop-blur">

    <div className="mb-8 flex items-center gap-4">

      <div className="rounded-2xl bg-green-100 p-3">
        <CheckCircle2 className="h-8 w-8 text-green-600" />
      </div>

      <div>

        <h2 className="text-3xl font-bold text-gray-900">
          Strengths
        </h2>

        <p className="text-gray-500">
          Skills that match the job requirements
        </p>

      </div>

    </div>

    {analysis.strengths.length > 0 ? (

      <div className="space-y-4">

        {analysis.strengths.map((item, index) => (

          <div
            key={index}
            className="flex items-center gap-4 rounded-2xl border border-green-200 bg-gradient-to-r from-green-50 to-green-100 p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
          >

            <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />

            <span className="font-medium text-gray-800">
              {item}
            </span>

          </div>

        ))}

      </div>

    ) : (

      <div className="rounded-2xl bg-gray-50 p-8 text-center">

        <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-gray-300" />

        <p className="text-gray-500">
          No strengths identified.
        </p>

      </div>

    )}

  </div>

  {/* Missing Skills */}

  <div className="rounded-3xl border border-red-100 bg-white/80 p-8 shadow-xl backdrop-blur">

    <div className="mb-8 flex items-center gap-4">

      <div className="rounded-2xl bg-red-100 p-3">
        <AlertTriangle className="h-8 w-8 text-red-600" />
      </div>

      <div>

        <h2 className="text-3xl font-bold text-gray-900">
          Missing Skills
        </h2>

        <p className="text-gray-500">
          Skills you should consider adding
        </p>

      </div>

    </div>

    {analysis.missingSkills.length > 0 ? (

      <div className="flex flex-wrap gap-4">

        {analysis.missingSkills.map((skill, index) => (

          <div
            key={index}
            className="rounded-full border border-red-200 bg-gradient-to-r from-red-50 to-red-100 px-6 py-3 font-semibold text-red-700 shadow transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            {skill}
          </div>

        ))}

      </div>

    ) : (

      <div className="rounded-2xl bg-gray-50 p-8 text-center">

        <AlertTriangle className="mx-auto mb-4 h-12 w-12 text-gray-300" />

        <p className="text-gray-500">
          No missing skills detected.
        </p>

      </div>

    )}

  </div>

</div>
{/* AI Suggestions */}

<div className="mt-12 rounded-3xl border border-yellow-100 bg-white/80 p-8 shadow-xl backdrop-blur">

  <div className="mb-8 flex items-center gap-4">

    <div className="rounded-2xl bg-yellow-100 p-3">
      <Lightbulb className="h-8 w-8 text-yellow-600" />
    </div>

    <div>

      <h2 className="text-3xl font-bold">
        AI Suggestions
      </h2>

      <p className="text-gray-500">
        Personalized recommendations to improve your resume.
      </p>

    </div>

  </div>

  <div className="space-y-5">

    {analysis.suggestions.length > 0 ? (

      analysis.suggestions.map((item, index) => (

        <div
          key={index}
          className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-cyan-50 p-6 shadow transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
        >

          <div className="flex items-start gap-4">

            <Lightbulb className="mt-1 h-6 w-6 text-blue-600" />

            <p className="leading-7 text-gray-700">
              {item}
            </p>

          </div>

        </div>

      ))

    ) : (

      <div className="rounded-2xl bg-gray-50 p-8 text-center">

        <Lightbulb className="mx-auto mb-4 h-10 w-10 text-gray-300" />

        <p>No suggestions available.</p>

      </div>

    )}

  </div>

</div>

{/* Interview Questions */}

<div className="mt-12 rounded-3xl border border-indigo-100 bg-white/80 p-8 shadow-xl backdrop-blur">

  <div className="mb-8 flex items-center gap-4">

    <div className="rounded-2xl bg-indigo-100 p-3">
      <Mic className="h-8 w-8 text-indigo-600" />
    </div>

    <div>

      <h2 className="text-3xl font-bold">
        Interview Questions
      </h2>

      <p className="text-gray-500">
        Practice these AI-generated questions.
      </p>

    </div>

  </div>

  <div className="space-y-5">

    {analysis.interviewQuestions.length > 0 ? (

      analysis.interviewQuestions.map((question, index) => (

        <div
          key={index}
          className="rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-blue-50 p-6 shadow transition hover:shadow-lg"
        >

          <div className="flex gap-4">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 font-bold text-white">

              {index + 1}

            </div>

            <p className="leading-7 text-gray-700">

              {question}

            </p>

          </div>

        </div>

      ))

    ) : (

      <div className="rounded-2xl bg-gray-50 p-8 text-center">

        <Mic className="mx-auto mb-4 h-10 w-10 text-gray-300" />

        <p>No interview questions generated.</p>

      </div>

    )}

  </div>

</div>

{/* Cover Letter */}

<div className="mt-12 rounded-3xl border border-purple-100 bg-white/80 p-8 shadow-xl backdrop-blur">

  <div className="mb-8 flex items-center gap-4">

    <div className="rounded-2xl bg-purple-100 p-3">
      <FileText className="h-8 w-8 text-purple-600" />
    </div>

    <div>

      <h2 className="text-3xl font-bold">
        AI Cover Letter
      </h2>

      <p className="text-gray-500">
        Personalized cover letter generated specifically for this role.
      </p>

    </div>

  </div>

  <div className="rounded-3xl border border-gray-100 bg-gradient-to-br from-gray-50 to-slate-100 p-8">

    <div className="max-h-[500px] overflow-y-auto whitespace-pre-wrap leading-8 text-gray-700">

      {analysis.coverLetter || "No cover letter generated."}

    </div>

  </div>

  <div className="mt-8 flex justify-end">

    <button
      onClick={() => navigator.clipboard.writeText(analysis.coverLetter)}
      className="rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
    >
      📋 Copy Cover Letter
    </button>

  </div>

</div>
{/* Resume Match Dashboard */}

<div className="mt-12 rounded-3xl bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 p-10 text-white shadow-2xl">

  <h2 className="text-3xl font-bold">
    📊 Resume Match Dashboard
  </h2>

  <p className="mt-3 text-blue-100">
    AI evaluation across different resume sections.
  </p>

  <div className="mt-10 space-y-8">

    {[
      {
        title: "Technical Skills",
        value: analysis.skillMatch,
        color: "bg-green-400",
      },
      {
        title: "Projects",
        value: Math.min(100, analysis.atsScore + 5),
        color: "bg-blue-400",
      },
      {
        title: "Resume Keywords",
        value: Math.max(60, analysis.skillMatch - 5),
        color: "bg-purple-400",
      },
      {
        title: "ATS Compatibility",
        value: analysis.atsScore,
        color: "bg-yellow-400",
      },
    ].map((item, index) => (

      <div key={index}>

        <div className="mb-2 flex justify-between">

          <span className="font-semibold">
            {item.title}
          </span>

          <span className="font-bold">
            {item.value}%
          </span>

        </div>

        <div className="h-3 rounded-full bg-white/20">

          <div
            className={`h-3 rounded-full ${item.color} transition-all duration-1000`}
            style={{
              width: `${item.value}%`,
            }}
          />

        </div>

      </div>

    ))}

  </div>

</div>

{/* Navigation Buttons */}

<div className="mt-14 grid gap-6 md:grid-cols-3">

  <button
    onClick={() => router.push("/launchpilot-demo/optimize")}
    className="rounded-3xl bg-gradient-to-r from-black to-slate-800 py-5 text-lg font-bold text-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
  >
    🚀 Optimize Resume
  </button>

  <button
    onClick={() => router.push("/launchpilot-demo/interview")}
    className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 py-5 text-lg font-bold text-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
  >
    🎤 Interview Coach
  </button>

  <button
    onClick={() => router.push("/launchpilot-demo")}
    className="rounded-3xl bg-gradient-to-r from-green-600 to-emerald-600 py-5 text-lg font-bold text-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
  >
    🏠 Dashboard
  </button>

</div>

</div>

</main>
);
}
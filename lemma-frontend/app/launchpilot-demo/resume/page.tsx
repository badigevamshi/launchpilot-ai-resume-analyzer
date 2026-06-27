"use client";

import ResumeUpload from "../components/ResumeUpload";

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-slate-100 py-10 px-6">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold">
          📄 Resume Upload
        </h1>

        <p className="mt-3 text-gray-600 text-lg">
          Upload your latest resume to let LaunchPilot AI analyze your skills,
          ATS score, and job compatibility.
        </p>

        <div className="mt-10">
          <ResumeUpload />
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6">

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold">
              🤖 Resume Analyzer
            </h2>

            <p className="mt-3 text-gray-500">
              Reads and understands your resume using AI.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold">
              📊 ATS Checker
            </h2>

            <p className="mt-3 text-gray-500">
              Calculates ATS compatibility for your target job.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold">
              💡 AI Suggestions
            </h2>

            <p className="mt-3 text-gray-500">
              Provides personalized improvements to strengthen your resume.
            </p>
          </div>

        </div>

      </div>

    </main>
  );
}
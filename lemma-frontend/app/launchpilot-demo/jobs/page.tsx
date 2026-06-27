"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function JobsPage() {
  const router = useRouter();

  const [company, setCompany] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [employmentType, setEmploymentType] = useState("Internship");
  const [location, setLocation] = useState("");
  const [jobDescription, setJobDescription] = useState("");

  const handleAnalyze = () => {
    if (!company || !jobTitle || !jobDescription) {
      alert("Please fill in Company Name, Job Title and Job Description.");
      return;
    }

    localStorage.setItem(
      "jobData",
      JSON.stringify({
        company,
        jobTitle,
        employmentType,
        location,
        jobDescription,
      })
    );

    router.push("/launchpilot-demo/analyze");
  };

  return (
    <main className="min-h-screen bg-slate-100 py-10 px-6">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white p-10 shadow-xl">

        <h1 className="text-5xl font-bold">
          💼 Job Description
        </h1>

        <p className="mt-3 text-lg text-gray-600">
          Enter the job details below. LaunchPilot AI will compare your resume
          with this job and generate ATS insights.
        </p>

        <div className="mt-10 grid gap-6">

          <div>
            <label className="mb-2 block font-semibold">
              Company Name
            </label>

            <input
              type="text"
              placeholder="Microsoft"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full rounded-xl border border-gray-300 p-4 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Job Title
            </label>

            <input
              type="text"
              placeholder="Software Engineer Intern"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="w-full rounded-xl border border-gray-300 p-4 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-semibold">
                Employment Type
              </label>

              <select
                value={employmentType}
                onChange={(e) => setEmploymentType(e.target.value)}
                className="w-full rounded-xl border border-gray-300 p-4 focus:border-blue-500 focus:outline-none"
              >
                <option>Internship</option>
                <option>Full-Time</option>
                <option>Part-Time</option>
                <option>Contract</option>
                <option>Remote</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Location
              </label>

              <input
                type="text"
                placeholder="Hyderabad"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-xl border border-gray-300 p-4 focus:border-blue-500 focus:outline-none"
              />
            </div>

          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Job Description
            </label>

            <textarea
              rows={12}
              placeholder="Paste the complete job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="w-full rounded-xl border border-gray-300 p-4 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <button
            onClick={handleAnalyze}
            className="mt-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-4 text-lg font-bold text-white transition hover:scale-[1.02]"
          >
            🚀 Analyze with AI
          </button>

        </div>

      </div>
    </main>
  );
}
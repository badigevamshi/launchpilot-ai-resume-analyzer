"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const steps = [
  "📄 Reading Resume...",
  "💼 Reading Job Description...",
  "📊 Calculating ATS Score...",
  "🧠 Finding Missing Skills...",
  "✍️ Generating Cover Letter...",
  "🎤 Preparing Interview Questions...",
];

export default function AnalyzePage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    async function analyze() {
      try {
        const resumeText = localStorage.getItem("resumeText") || "";

        const jobData = JSON.parse(
          localStorage.getItem("jobData") || "{}"
        );

        if (!resumeText) {
          alert("Resume not found. Please upload your resume again.");
          router.push("/launchpilot-demo/resume");
          return;
        }

        if (!jobData.jobDescription) {
          alert("Job description not found.");
          router.push("/launchpilot-demo/jobs");
          return;
        }

        const interval = setInterval(() => {
          setCurrentStep((prev) =>
            prev < steps.length - 1 ? prev + 1 : prev
          );
        }, 1000);

        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            resumeText,
            jobDescription: jobData.jobDescription,
          }),
        });

        clearInterval(interval);

        const result = await response.json();

        console.log("Gemini Result:", result);

        if (!response.ok) {
          alert(result.error || "Analysis failed.");
          return;
        }

        localStorage.setItem(
          "analysis",
          JSON.stringify(result)
        );

        router.push("/launchpilot-demo/results");

      } catch (error) {
        console.error(error);
        alert("Something went wrong while analyzing.");
      }
    }

    analyze();
  }, [router]);

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-10 shadow-xl">

        <h1 className="text-4xl font-bold text-center">
          🤖 LaunchPilot AI
        </h1>

        <p className="mt-3 text-center text-gray-500">
          AI is analyzing your resume...
        </p>

        <div className="mt-10 space-y-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`rounded-xl border p-4 ${
                index <= currentStep
                  ? "border-green-500 bg-green-50"
                  : "border-gray-200 bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{step}</span>

                {index < currentStep && (
                  <span className="text-green-600 text-xl">✓</span>
                )}

                {index === currentStep && (
                  <span className="animate-pulse text-xl">⏳</span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
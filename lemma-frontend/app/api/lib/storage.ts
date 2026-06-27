export function saveResumeText(text: string) {
  localStorage.setItem("resumeText", text);
}

export function getResumeText() {
  return localStorage.getItem("resumeText") || "";
}

export function saveAnalysis(data: any) {
  localStorage.setItem("analysis", JSON.stringify(data));
}

export function getAnalysis() {
  const data = localStorage.getItem("analysis");
  return data ? JSON.parse(data) : null;
}
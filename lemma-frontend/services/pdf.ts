import pdf from "pdf-parse";

export async function extractResumeText(file: File) {
  const buffer = Buffer.from(await file.arrayBuffer());

  const data = await pdf(buffer);

  return data.text;
}
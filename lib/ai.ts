export async function generateSummary(repoName: string, description: string, fileList: string[]) {
  const prompt = `
You are analyzing a GitHub repository. Based on the info below, write a short, clear summary (3-4 sentences) explaining what this project does, its likely tech stack, and its purpose.

Repo name: ${repoName}
Description: ${description || "No description provided"}
File structure (top files/folders): ${fileList.slice(0, 30).join(", ")}

Respond with plain text only, no markdown.
`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    }
  );

  const json = await res.json();
  console.log("Gemini API response:", JSON.stringify(json, null, 2));

  return json.candidates?.[0]?.content?.parts?.[0]?.text || "Summary generate nahi ho paya.";
}
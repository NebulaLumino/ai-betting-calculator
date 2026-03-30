import { NextRequest, NextResponse } from "next/server";
export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt) return NextResponse.json({ error: "No prompt provided." }, { status: 400 });
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "OPENAI_API_KEY not configured." }, { status: 500 });
    const OpenAI = (await import("openai")).default;
    const openai = new OpenAI({ apiKey, baseURL: "https://api.deepseek.com/v1" });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert AI assistant. Output ONLY the raw markdown content — no preamble, no explanation. Use proper markdown headings, tables, and bold text." },
        { role: "user", content: prompt },
      ],
      temperature: 0.7, max_tokens: 1200,
    });
    return NextResponse.json({ output: completion.choices[0]?.message?.content || "" });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Unknown error" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import OpenAI from "openai";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const { agentName, userInput } = await req.json();
    const agentPath = path.join(process.cwd(), "agents", `${agentName}.md`);

    if (!fs.existsSync(agentPath)) {
      return NextResponse.json({ error: "Agent not found." }, { status: 404 });
    }

    const systemPrompt = fs.readFileSync(agentPath, "utf8");

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const completion = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userInput },
      ],
    });

    const content = completion.choices[0].message.content;
    return NextResponse.json({ output: content });
  } catch (err) {
    console.error(err);
    const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

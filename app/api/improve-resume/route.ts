import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { resume } = await request.json();

    if (!resume || typeof resume !== "string") {
      return NextResponse.json(
        { error: "Resume content is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    const useDemoMode = process.env.DEMO_MODE === "true";

    console.log("API Key exists:", !!apiKey);
    console.log("API Key length:", apiKey?.length);
    console.log("Demo mode:", useDemoMode);

    // Demo mode for testing without API credits
    if (useDemoMode) {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API delay

      const demoImprovement = `${resume}

[DEMO MODE - This is a simulated improvement. Add credits to your Anthropic account for real AI improvements.]

SUGGESTED IMPROVEMENTS:
• Use stronger action verbs (e.g., "Spearheaded" instead of "Helped")
• Add quantifiable metrics (e.g., "Increased performance by 30%")
• Focus on impact and results, not just tasks
• Tailor content to target job descriptions
• Keep format consistent throughout`;

      return NextResponse.json({ improved: demoImprovement });
    }

    if (!apiKey) {
      return NextResponse.json(
        { error: "API key not configured. Please add ANTHROPIC_API_KEY to your .env.local file" },
        { status: 500 }
      );
    }

    const anthropic = new Anthropic({
      apiKey: apiKey,
    });

    const message = await anthropic.messages.create({
      model: "claude-3-5-haiku-20241022",
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: `You are an expert resume writer and career coach. Please analyze and improve the following resume.

Your improvements should:
1. Enhance clarity and impact of accomplishments
2. Use strong action verbs
3. Quantify achievements where possible
4. Improve formatting and structure
5. Fix any grammar or spelling errors
6. Make it more professional and compelling
7. Ensure consistent formatting throughout

Please return ONLY the improved resume text, without any explanations or commentary.

Here is the resume to improve:

${resume}`,
        },
      ],
    });

    const improvedResume =
      message.content[0].type === "text" ? message.content[0].text : "";

    return NextResponse.json({ improved: improvedResume });
  } catch (error) {
    console.error("Error improving resume:", error);

    let errorMessage = "Failed to improve resume. Please try again.";

    if (error instanceof Error) {
      errorMessage = error.message;
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

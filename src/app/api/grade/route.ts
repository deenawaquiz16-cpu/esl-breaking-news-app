import { NextResponse } from 'next/server';
import { generateText } from 'ai';
import { openai } from '@ai-sdk/openai';

// This matches the Writing Assessment Rubric given in the prompt
const RUBRIC = `
Criteria:
- Mechanics & Punctuation (0-5)
- Capitalization (0-5)
- Subject-Verb Agreement (0-5)
- Syntactic Integrity (0-5)
- Grammatical Consistency (0-5)
- Lexical Precision (0-5)
- Structural Organization (0-5)
- Content & Development (0-5)
Total possible score: 40
`;

export async function POST(req: Request) {
  try {
    const { writingTasks } = await req.json();

    if (!writingTasks || writingTasks.length === 0) {
      return NextResponse.json({ error: 'No writing tasks provided' }, { status: 400 });
    }

    const studentSubmission = writingTasks.map((t: any, i: number) => 
      `Prompt ${i + 1}: ${t.prompt}\nStudent Response: ${t.response}\n`
    ).join('\n');

    const hasApiKey = !!process.env.OPENAI_API_KEY;

    if (hasApiKey) {
      const { text } = await generateText({
        model: openai('gpt-4o'),
        system: `You are an expert ESL teacher. Grade the student's short responses using the provided 40-point rubric. Provide corrections for their mistakes, rate their response, and give a final score out of 40.\n\nRubric:\n${RUBRIC}`,
        prompt: `Here is the student's submission:\n\n${studentSubmission}\n\nPlease output the total score first (e.g., Score: 35/40), followed by a constructive breakdown of feedback.`,
      });

      // Simple extraction of a score from the AI output (e.g. "Score: 35/40")
      const scoreMatch = text.match(/(\d+)\/40/);
      const score = scoreMatch ? parseInt(scoreMatch[1]) : 35; // default if not found

      return NextResponse.json({ 
        scores: { total: score },
        feedback: text
      });
    } else {
      // Fallback Mock Grader if no API key is provided
      console.log("No OPENAI_API_KEY found, using mock grader.");
      return NextResponse.json({
        scores: { total: 32 },
        feedback: `Score: 32/40\n\nGreat effort! You clearly understood the prompts.\n\nFeedback & Corrections:\n- Mechanics & Punctuation: 4/5 (Watch out for missing periods at the end of sentences.)\n- Syntactic Integrity: 4/5 (Try to avoid run-on sentences.)\n- Content & Development: 4/5 (Good details, but you can explain your 'why' a little more.)\n\nOverall, good use of the new vocabulary! (Note: This is a placeholder mock grade because the AI API key is not set up on the server).`
      });
    }

  } catch (error) {
    console.error('Grading Error:', error);
    return NextResponse.json({ error: 'Failed to grade submission' }, { status: 500 });
  }
}

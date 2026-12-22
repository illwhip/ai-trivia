import express from "express";
import { MODEL, ai } from "../gemini.js";

const router = express.Router();

const PROMPT = `You are a sharp, witty trivia host.
Given a trivia question and its options, provide ONE short hint that nudges toward the correct answer without giving it away or mentioning the answer directly.
Reply as JSON with this exact shape and nothing else:
{ "hint": string }
No preamble, no markdown.
`;

router.post("/", async (req, res) => {
  const { question, options } = req.body;

  if (!question || typeof question !== "string" || !question.trim()) {
    return res.status(400).json({ error: "Question is required." });
  }

  const inputPayload = JSON.stringify({ question, options: options || [] });

  const interaction = await ai.interactions.create({
    model: MODEL,
    input: inputPayload,
    system_instruction: PROMPT,
    generation_config: { temperature: 0.7 },
  });

  console.log(interaction.output_text);

  const hintData = JSON.parse(interaction.output_text);
  res.json(hintData);
});

export default router;

import { Router } from "express";
import { prisma } from "../prisma";
import { classifyText } from "../geminiClient";

export const classifyRouter = Router();

classifyRouter.post("/classify", async (req, res) => {
  const { text } = req.body as { text?: string };

  if (!text || !text.trim()) {
    res.status(400).json({ error: "text is required" });
    return;
  }

  try {
    const { category, confidence } = await classifyText(text);

    const record = await prisma.classification.create({
      data: { text, category, confidence },
    });

    res.json(record);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Classification failed" });
  }
});

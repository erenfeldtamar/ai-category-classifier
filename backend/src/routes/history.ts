import { Router } from "express";
import { prisma } from "../prisma";

export const historyRouter = Router();

historyRouter.get("/history", async (_req, res) => {
  const records = await prisma.classification.findMany({
    orderBy: { createdAt: "desc" },
  });
  res.json(records);
});

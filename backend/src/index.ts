import "dotenv/config";
import express from "express";
import cors from "cors";
import { classifyRouter } from "./routes/classify";
import { historyRouter } from "./routes/history";

const app = express();
const port = process.env.PORT ?? 4000;

app.use(cors());
app.use(express.json());

app.use("/api", classifyRouter);
app.use("/api", historyRouter);

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});

import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("VEOX server is running");
});

app.post("/api/generate", (req, res) => {
  const { prompt } = req.body;
  if (!prompt) {
    return res.status(400).json({ message: "Prompt is required." });
  }
  if (!process.env.KLING_API_KEY) {
    return res.json({
      message: "Server works, but KLING_API_KEY is not set yet.",
    });
  }
  // Kling API call will be added here in the next step.
  res.json({
    message: "Key found. Kling connection comes in the next step.",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));

const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const OpenAI = require("openai");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "30kb" }));
app.use("/api/", rateLimit({ windowMs: 60 * 1000, limit: 15 }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/generate", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: "Le service IA n'est pas encore configuré. La clé API doit être ajoutée comme variable secrète sur l'hébergeur."
      });
    }

    const { topic, platform, tone, goal } = req.body || {};
    if (![topic, platform, tone, goal].every(v => typeof v === "string" && v.trim())) {
      return res.status(400).json({ error: "Remplis tous les champs avant de générer." });
    }
    if (topic.length > 1000 || goal.length > 300) {
      return res.status(400).json({ error: "Le texte saisi est trop long." });
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: "Tu es PostPilot AI, un assistant de rédaction pour réseaux sociaux. Rédige en français, de façon claire, utile et adaptée à la plateforme. N'invente pas de faits sur une entreprise ou un produit.",
      input: `Crée une publication pour ${platform}. Sujet : ${topic}. Ton : ${tone}. Objectif : ${goal}. Fournis un texte prêt à publier avec une accroche, un corps et quelques hashtags pertinents.`
    });

    res.json({ text: response.output_text || "Aucun texte n'a été généré." });
  } catch (error) {
    console.error("Generation error:", error.message);
    res.status(500).json({ error: "La génération a échoué. Réessaie plus tard." });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => console.log(`PostPilot AI écoute sur le port ${PORT}`));

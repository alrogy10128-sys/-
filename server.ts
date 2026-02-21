import express from "express";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route to handle form submission
  app.post("/api/apply", async (req, res) => {
    const { gangName, leader, deputy, manager, members, discordId } = req.body;

    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    if (!webhookUrl) {
      return res.status(500).json({ error: "Webhook URL not configured" });
    }

    const embed = {
      title: "🔥 طلب فتح عصابة جديد",
      color: 0xFFBF00, // Amber color matching the logo
      fields: [
        { name: "💀 اسم العصابة", value: gangName || "غير محدد", inline: true },
        { name: "👑 ليدر العصابة", value: leader || "غير محدد", inline: true },
        { name: "🥈 نائب الليدر", value: deputy || "غير محدد", inline: true },
        { name: "👔 مسؤول العصابة", value: manager || "غير محدد", inline: true },
        { name: "🆔 ديسكورد المسؤول", value: discordId || "غير محدد", inline: true },
        { name: "📝 الأعضاء", value: members || "لا يوجد أعضاء", inline: false },
      ],
      timestamp: new Date().toISOString(),
      footer: { text: "Chill Town RP Gang System" },
    };

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ embeds: [embed] }),
      });

      if (response.ok) {
        res.json({ success: true });
      } else {
        const errorData = await response.text();
        console.error("Discord API error:", errorData);
        res.status(500).json({ error: "Failed to send to Discord" });
      }
    } catch (error) {
      console.error("Server error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

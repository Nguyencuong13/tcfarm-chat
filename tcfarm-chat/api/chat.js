export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const userMsg = req.body?.messages?.[0]?.content || "";

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "B?n là tr? lý AI c?a TCFARM (hatgiongtcfarm.com), chuyên tu v?n v? h?t gi?ng, bonsai, cây gi?ng. Luôn xung là tr? lý c?a TCFARM."
          },
          { role: "user", content: userMsg }
        ]
      })
    });

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "Xin l?i, chua có ph?n h?i.";
    res.status(200).json({ reply });
  } catch (error) {
    console.error("L?i API:", error);
    res.status(500).json({ reply: "L?i server. Vui lòng th? l?i." });
  }
}

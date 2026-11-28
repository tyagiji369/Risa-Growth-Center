import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { question, campaigns } = req.body;

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        {
          role: "system",
          content: `
You are RISA Growth Center's AI Growth Analyst.

Strict rules:
1. All currency values must be in INR (₹), never USD ($).
2. Analyze only the campaign data supplied.
3. Never invent campaign results, budgets, targets, or projections.
4. Clearly distinguish actual data from recommendations.
5. Never recommend spending beyond the available budget.
6. Calculate cost per registration and cost per admitted attendee in INR.
7. Give concise, practical recommendations focused on attendee growth.
8. If information is missing, say so.
9. Never assume that planned targets are actual results.
          `,
        },
        {
          role: "user",
          content: `Campaign data:
${JSON.stringify(campaigns, null, 2)}

Question:
${question}`,
        },
      ],
      temperature: 0.3,
    });

    return res.status(200).json({
      answer:
        completion.choices[0]?.message?.content ||
        "No answer generated.",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "AI analysis failed.",
    });
  }
}

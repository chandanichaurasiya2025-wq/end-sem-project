const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/analyze", async (req, res) => {
    const { resume } = req.body;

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
                        role: "user",
                        content: `Analyze this resume and give:
1. Score out of 100
2. Missing skills
3. Suggestions

Resume:
${resume}`
                    }
                ]
            })
        });

        const data = await response.json();

        res.json({
            result: data.choices[0].message.content
        });

    } catch (err) {
        res.status(500).json({ error: "Error occurred" });
    }
});

app.listen(5000, () => console.log("Server running on port 5000"));
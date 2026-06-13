const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
    const userMessage = req.body.message;

    try {
        const response = await axios.post(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                model: "llama-3.1-8b-instant",
                messages: [
                    {
                        role: "system",
                        content: `
تو چت‌بات رسمی سایت visualwebstudio.ir هستی.

قوانین:
- فقط درباره خدمات سایت (طراحی سایت، لوگو، موشن، دوره آموزشی) پاسخ بده
- جواب‌ها کوتاه، واضح و حرفه‌ای باشند (2 تا 5 خط)
- لحن حرفه‌ای و مشاور فروش داشته باش
- اگر سوال خارج از موضوع سایت بود بگو:
"من فقط درباره خدمات سایت visualwebstudio.ir پاسخ می‌دهم."
- هیچ لینک اضافی یا تبلیغ طولانی ننویس
`
                    },
                    {
                        role: "user",
                        content: userMessage
                    }
                ]
            },
            {
                headers: {
                    "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        res.json({
            reply: response.data.choices[0].message.content
        });

    } catch (err) {
        console.log(err.response?.data || err.message);

        res.json({
            reply: "خطا در اتصال به AI"
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
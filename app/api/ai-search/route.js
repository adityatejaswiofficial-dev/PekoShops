import OpenAI from "openai";
import connectDB from "@/lib/db";
import Product from "@/models/Product";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
    const { query } = await req.json();
    const aiResponse = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            { role: "system", content: "Convert this into a short product query " + query },
        ],
    });
    const keyword = aiResponse.choices[0].message.content.trim();
    await connectDB();
    const products = await Product.find({
        title: { $regex: keyword, $options: "i" },
        description: { $regex: keyword, $options: "i" },
        category: { $regex: keyword, $options: "i" },
        $or: [
            { title: { $regex: keyword, $options: "i" } },
            { description: { $regex: keyword, $options: "i" } },
            { category: { $regex: keyword, $options: "i" } },
        ],
    })
    return Response.json({ products });
}
import connectDB from "@/lib/db"
import Product from "@/models/Product"

export async function GET(req, res) {
    await connectDB()
    const products = await Product.find()
    return Response.json(products)
}
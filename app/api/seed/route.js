import connectDB from "@/lib/db";
import Product from "@/models/Product";

export async function GET(req, res) {
    await connectDB();

    const products = await Product.find();
    await Product.deleteMany();

    await Product.insertMany([
        {
            title: "Blue T-Shirt",
            description: "A comfortable blue t-shirt made from 100% cotton.",
            price: 19.99,
            image: "https://picsum.photos/500/500",
            category: "Clothing"
        },
        {
            title: "Black Hoodie",
            description: "Warm and stylish hoodie for everyday wear.",
            price: 39.99,
            image: "https://picsum.photos/500/500",
            category: "Clothing"
        },
        {
            title: "White Sneakers",
            description: "Classic white sneakers with durable soles.",
            price: 59.99,
            image: "https://picsum.photos/500/500",
            category: "Footwear"
        },
        {
            title: "Running Shoes",
            description: "Lightweight shoes designed for comfort and speed.",
            price: 74.99,
            image: "https://picsum.photos/500/500",
            category: "Footwear"
        },
        {
            title: "Leather Wallet",
            description: "Premium leather wallet with multiple compartments.",
            price: 24.99,
            image: "https://picsum.photos/500/500",
            category: "Accessories"
        },
        {
            title: "Smart Watch",
            description: "Track fitness, notifications, and more.",
            price: 129.99,
            image: "https://picsum.photos/500/500",
            category: "Electronics"
        },
        {
            title: "Wireless Earbuds",
            description: "Crystal clear sound with long battery life.",
            price: 49.99,
            image: "https://picsum.photos/500/500",
            category: "Electronics"
        },
        {
            title: "Gaming Mouse",
            description: "High precision mouse with RGB lighting.",
            price: 34.99,
            image: "https://picsum.photos/500/500",
            category: "Electronics"
        },
        {
            title: "Mechanical Keyboard",
            description: "Responsive mechanical switches for gaming.",
            price: 89.99,
            image: "https://picsum.photos/500/500",
            category: "Electronics"
        },
        {
            title: "Laptop Backpack",
            description: "Spacious backpack with laptop compartment.",
            price: 44.99,
            image: "https://picsum.photos/500/500",
            category: "Bags"
        },
        {
            title: "Travel Duffel Bag",
            description: "Perfect companion for weekend trips.",
            price: 54.99,
            image: "https://picsum.photos/500/500",
            category: "Bags"
        },
        {
            title: "Sunglasses",
            description: "UV-protected stylish sunglasses.",
            price: 29.99,
            image: "https://picsum.photos/500/500",
            category: "Accessories"
        },
        {
            title: "Baseball Cap",
            description: "Adjustable cap for casual wear.",
            price: 14.99,
            image: "https://picsum.photos/500/500",
            category: "Accessories"
        },
        {
            title: "Denim Jacket",
            description: "Classic denim jacket with modern fit.",
            price: 64.99,
            image: "https://picsum.photos/500/500",
            category: "Clothing"
        },
        {
            title: "Sports Bottle",
            description: "Reusable water bottle for workouts.",
            price: 12.99,
            image: "https://picsum.photos/500/500",
            category: "Fitness"
        },
        {
            title: "Yoga Mat",
            description: "Non-slip yoga mat for daily exercise.",
            price: 27.99,
            image: "https://picsum.photos/500/500",
            category: "Fitness"
        },
        {
            title: "Bluetooth Speaker",
            description: "Portable speaker with rich bass.",
            price: 59.99,
            image: "https://picsum.photos/500/500",
            category: "Electronics"
        },
        {
            title: "Phone Stand",
            description: "Adjustable stand for smartphones.",
            price: 9.99,
            image: "https://picsum.photos/500/500",
            category: "Accessories"
        },
        {
            title: "Coffee Mug",
            description: "Ceramic mug for your favorite beverages.",
            price: 11.99,
            image: "https://picsum.photos/500/500",
            category: "Home"
        },
        {
            title: "Desk Lamp",
            description: "Modern LED desk lamp with brightness control.",
            price: 32.99,
            image: "https://picsum.photos/500/500",
            category: "Home"
        },
        {
            title: "Office Chair",
            description: "Ergonomic chair for maximum comfort.",
            price: 149.99,
            image: "https://picsum.photos/500/500",
            category: "Furniture"
        },
        {
            title: "Wooden Table",
            description: "Minimalist wooden table for home office.",
            price: 199.99,
            image: "https://picsum.photos/500/500",
            category: "Furniture"
        },
        {
            title: "Notebook",
            description: "Premium notebook for notes and sketches.",
            price: 7.99,
            image: "https://picsum.photos/500/500",
            category: "Stationery"
        },
        {
            title: "Gel Pen Set",
            description: "Smooth writing colorful gel pens.",
            price: 6.99,
            image: "https://picsum.photos/500/500",
            category: "Stationery"
        },
        {
            title: "Power Bank",
            description: "Fast-charging power bank with high capacity.",
            price: 39.99,
            image: "https://picsum.photos/500/500",
            category: "Electronics"
        },
        {
            title: "USB-C Cable",
            description: "Durable fast charging USB-C cable.",
            price: 8.99,
            image: "https://picsum.photos/500/500",
            category: "Electronics"
        },
        {
            title: "Action Camera",
            description: "Capture adventures in high definition.",
            price: 179.99,
            image: "https://picsum.photos/500/500",
            category: "Electronics"
        },
        {
            title: "Tripod Stand",
            description: "Stable tripod for cameras and phones.",
            price: 24.99,
            image: "https://picsum.photos/500/500",
            category: "Photography"
        },
        {
            title: "Fitness Tracker",
            description: "Monitor steps, sleep, and heart rate.",
            price: 69.99,
            image: "https://picsum.photos/500/500",
            category: "Fitness"
        },
        {
            title: "Protein Shaker",
            description: "Leak-proof shaker bottle for protein drinks.",
            price: 13.99,
            image: "https://picsum.photos/500/500",
            category: "Fitness"
        },
        {
            title: "Bean Bag",
            description: "Comfortable bean bag for relaxing.",
            price: 89.99,
            image: "https://picsum.photos/500/500",
            category: "Furniture"
        }
    ])
    return Response.json({ message: "Products seeded successfully" });
}
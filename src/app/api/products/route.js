import { PrismaClient } from '@prisma/client'
import { NextResponse } from 'next/server';
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const prisma = new PrismaClient()

export const POST = async (req) => {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await req.json();
    const newProduct = await prisma.product.create({ data });
    return Response.json(newProduct);
  } catch (error) {
    console.error(error);
    return new Response("Error adding product", { status: 500 });
  }
};

// Handle GET request - Fetch all or by category
export const GET = async (req) => {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const skip = parseInt(searchParams.get('skip')) || 0;
    const limit = parseInt(searchParams.get('limit')) || 10;

    const products = await prisma.product.findMany({
      where: category
        ? {
          category: {
            equals: category,
            mode: 'insensitive',
          },
        }
        : {},
      select: {
        id: true,
        name: true,
        imageUrl: true,
        price: true,
        rating: true,
        site: true,
        link: true,
        likes: true,
        category: true,
      },
      orderBy: {
        likes: 'desc',
      },
      skip: skip,
      take: limit + 1, // Fetch one extra to check if there are more
    });

    const hasMore = products.length > limit;
    const resultProducts = hasMore ? products.slice(0, limit) : products;

    return NextResponse.json({
      products: resultProducts,
      hasMore,
    });
  } catch (error) {
    console.error("GET error:", error);
    return new NextResponse("Error fetching products", { status: 500 });
  }
};

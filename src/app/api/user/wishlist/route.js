import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET /api/user/wishlist — fetch all wishlisted product IDs and full product details
export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.email) {
            return Response.json({ error: "Not authenticated" }, { status: 401 });
        }

        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
            include: {
                wishlist: {
                    include: { product: true },
                    orderBy: { createdAt: "desc" },
                },
            },
        });

        const wishlistItems = user?.wishlist.map((w) => w.product) || [];
        const wishlistIds = wishlistItems.map((p) => p.id);

        return Response.json({ wishlist: wishlistItems, wishlistIds });
    } catch (err) {
        console.error("❌ Wishlist GET Error:", err);
        return Response.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

// POST /api/user/wishlist — toggle a product in the wishlist (add if not present, remove if already there)
export async function POST(req) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.email) {
            return Response.json({ error: "Not authenticated" }, { status: 401 });
        }

        const { productId } = await req.json();
        if (!productId) {
            return Response.json({ error: "productId is required" }, { status: 400 });
        }

        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
        });

        if (!user) {
            return Response.json({ error: "User not found" }, { status: 404 });
        }

        // Check if already wishlisted
        const existing = await prisma.wishlist.findUnique({
            where: { userId_productId: { userId: user.id, productId: parseInt(productId) } },
        });

        if (existing) {
            // Remove from wishlist
            await prisma.wishlist.delete({ where: { id: existing.id } });
            return Response.json({ action: "removed", message: "Removed from Wishlist" });
        } else {
            // Add to wishlist
            await prisma.wishlist.create({
                data: { userId: user.id, productId: parseInt(productId) },
            });
            return Response.json({ action: "added", message: "Added to Wishlist ✨" });
        }
    } catch (err) {
        console.error("❌ Wishlist POST Error:", err);
        return Response.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

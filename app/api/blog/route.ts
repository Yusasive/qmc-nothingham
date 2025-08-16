import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import dbConnect from "@/lib/mongoose";
import Blog from "@/models/Blog";
import { authOptions } from "@/lib/auth"; 

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const limit = parseInt(searchParams.get("limit") || "10");
    const page = parseInt(searchParams.get("page") || "1");

    let query: any = {};
    if (status) query.status = status;

    const blogs = await Blog.find(query)
      .populate("author", "name email")
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await Blog.countDocuments(query);

    return NextResponse.json({
      blogs,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        page,
        limit,
      },
    });
  } catch (error) {
    console.error("❌ Error fetching blogs:", error);
    return NextResponse.json(
      { error: "Failed to fetch blog posts", details: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || !session.user.id) {
      console.error("❌ Unauthorized or missing user ID in session:", session);
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const body = await request.json();
    console.log("📥 Incoming blog post body:", body);

    if (!body.title || !body.content || !body.status) {
      return NextResponse.json(
        { error: "Missing required fields: title, content, status" },
        { status: 400 }
      );
    }

    const slug = body.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const blog = new Blog({
      ...body,
      slug,
      author: session.user.id,
    });

    await blog.save();
    await blog.populate("author", "name email");

    return NextResponse.json(blog, { status: 201 });
  } catch (error) {
    console.error("❌ Blog creation failed:", error);
    return NextResponse.json(
      { error: "Failed to create blog post", details: String(error) },
      { status: 500 }
    );
  }
}

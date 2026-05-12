import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { productService } from "@/services/productService";

// GET /api/products - Get all products with filters
export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;

        // Parse query parameters
        const category = searchParams.get("category") || undefined;
        const minPrice = searchParams.get("minPrice") ? parseInt(searchParams.get("minPrice")!) : undefined;
        const maxPrice = searchParams.get("maxPrice") ? parseInt(searchParams.get("maxPrice")!) : undefined;
        const sizes = searchParams.get("sizes")?.split(",") || undefined;
        const colors = searchParams.get("colors")?.split(",") || undefined;
        const isNew = searchParams.get("isNew") === "true" ? true : searchParams.get("isNew") === "false" ? false : undefined;
        const isSale = searchParams.get("isSale") === "true" ? true : searchParams.get("isSale") === "false" ? false : undefined;
        const inStock = searchParams.get("inStock") === "true" ? true : searchParams.get("inStock") === "false" ? false : undefined;
        const searchQuery = searchParams.get("search") || undefined;
        const sortBy = (searchParams.get("sortBy") as any) || "newest";
        const page = searchParams.get("page") ? parseInt(searchParams.get("page")!) : 1;
        const limit = searchParams.get("limit") ? parseInt(searchParams.get("limit")!) : 12;

        const result = await productService.getProducts({
            category,
            minPrice,
            maxPrice,
            sizes,
            colors,
            isNew,
            isSale,
            inStock,
            searchQuery,
            sortBy,
            page,
            limit,
        });

        return NextResponse.json({
            success: true,
            data: result.products,
            pagination: {
                page: result.page,
                limit,
                total: result.total,
                totalPages: result.totalPages,
                hasNext: result.page < result.totalPages,
                hasPrev: result.page > 1,
            },
        });
    } catch (error) {
        console.error("GET /api/products error:", error);
        return NextResponse.json(
            {
                success: false,
                error: "Failed to fetch products",
                message: error instanceof Error ? error.message : "Unknown error",
            },
            { status: 500 }
        );
    }
}

// POST /api/products - Create a new product (admin only)
export async function POST(request: NextRequest) {
    try {
        const supabase = await createServerSupabaseClient();

        // Check authentication
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) {
            return NextResponse.json(
                { success: false, error: "Unauthorized" },
                { status: 401 }
            );
        }

        // Check admin role
        const { data: profile, error: profileError } = await supabase
            .from("profiles")
            .select("role")
            .eq("id", user.id)
            .single();

        if (profileError || !profile || profile.role !== "admin") {
            return NextResponse.json(
                { success: false, error: "Forbidden: Admin access required" },
                { status: 403 }
            );
        }

        const body = await request.json();

        // Validate required fields
        const requiredFields = ["name", "slug", "price", "category"];
        for (const field of requiredFields) {
            if (!body[field]) {
                return NextResponse.json(
                    { success: false, error: `Missing required field: ${field}` },
                    { status: 400 }
                );
            }
        }

        // Validate price is positive
        if (body.price <= 0) {
            return NextResponse.json(
                { success: false, error: "Price must be greater than 0" },
                { status: 400 }
            );
        }

        // Check if slug already exists
        const { data: existingProduct } = await supabase
            .from("products")
            .select("id")
            .eq("slug", body.slug)
            .single();

        if (existingProduct) {
            return NextResponse.json(
                { success: false, error: "Product with this slug already exists" },
                { status: 409 }
            );
        }

        // Insert product
        const { data: product, error: insertError } = await supabase
            .from("products")
            .insert({
                name: body.name,
                slug: body.slug,
                description: body.description || null,
                price: body.price,
                compare_price: body.comparePrice || null,
                category: body.category,
                subcategory: body.subcategory || null,
                images: body.images || [],
                sizes: body.sizes || [],
                colors: body.colors || [],
                tags: body.tags || [],
                in_stock: body.inStock ?? true,
                stock_quantity: body.stockQuantity ?? 0,
                is_new: body.isNew ?? false,
                is_featured: body.isFeatured ?? false,
                is_sale: body.isSale ?? false,
                meta_title: body.metaTitle || null,
                meta_description: body.metaDescription || null,
            })
            .select()
            .single();

        if (insertError) {
            console.error("Error creating product:", insertError);
            return NextResponse.json(
                { success: false, error: "Failed to create product", details: insertError.message },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            data: product,
            message: "Product created successfully",
        });
    } catch (error) {
        console.error("POST /api/products error:", error);
        return NextResponse.json(
            {
                success: false,
                error: "Failed to create product",
                message: error instanceof Error ? error.message : "Unknown error",
            },
            { status: 500 }
        );
    }
}
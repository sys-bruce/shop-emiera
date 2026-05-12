import { createClient } from "@/lib/supabase/client";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Database } from "@/types/supabase";

export type Product = Database["public"]["Tables"]["products"]["Row"];
export type ProductInsert = Database["public"]["Tables"]["products"]["Insert"];
export type ProductUpdate = Database["public"]["Tables"]["products"]["Update"];

export interface ProductFilters {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    sizes?: string[];
    colors?: string[];
    isNew?: boolean;
    isSale?: boolean;
    inStock?: boolean;
    searchQuery?: string;
    sortBy?: "newest" | "price_asc" | "price_desc" | "popular" | "rating";
    page?: number;
    limit?: number;
}

export interface ProductsResponse {
    products: Product[];
    total: number;
    page: number;
    totalPages: number;
}

class ProductService {
    private supabase = createClient();

    /**
     * Get all products with optional filtering and pagination
     */
    async getProducts(filters: ProductFilters = {}): Promise<ProductsResponse> {
        const {
            category,
            minPrice,
            maxPrice,
            sizes,
            colors,
            isNew,
            isSale,
            inStock,
            searchQuery,
            sortBy = "newest",
            page = 1,
            limit = 12,
        } = filters;

        let query = this.supabase
            .from("products")
            .select("*", { count: "exact" });

        // Apply filters
        if (category) {
            query = query.eq("category", category);
        }

        if (minPrice !== undefined) {
            query = query.gte("price", minPrice);
        }

        if (maxPrice !== undefined) {
            query = query.lte("price", maxPrice);
        }

        if (sizes && sizes.length > 0) {
            query = query.overlaps("sizes", sizes);
        }

        if (colors && colors.length > 0) {
            query = query.overlaps("colors", colors);
        }

        if (isNew !== undefined) {
            query = query.eq("is_new", isNew);
        }

        if (isSale !== undefined) {
            query = query.eq("is_sale", isSale);
        }

        if (inStock !== undefined) {
            query = query.eq("in_stock", inStock);
        }

        if (searchQuery) {
            query = query.ilike("name", `%${searchQuery}%`);
        }

        // Apply sorting
        switch (sortBy) {
            case "newest":
                query = query.order("created_at", { ascending: false });
                break;
            case "price_asc":
                query = query.order("price", { ascending: true });
                break;
            case "price_desc":
                query = query.order("price", { ascending: false });
                break;
            case "popular":
                query = query.order("review_count", { ascending: false });
                break;
            case "rating":
                query = query.order("rating", { ascending: false });
                break;
            default:
                query = query.order("created_at", { ascending: false });
        }

        // Apply pagination
        const from = (page - 1) * limit;
        const to = from + limit - 1;
        query = query.range(from, to);

        const { data, error, count } = await query;

        if (error) {
            console.error("Error fetching products:", error);
            throw new Error(error.message);
        }

        return {
            products: data || [],
            total: count || 0,
            page,
            totalPages: Math.ceil((count || 0) / limit),
        };
    }

    /**
     * Get a single product by slug
     */
    async getProductBySlug(slug: string): Promise<Product | null> {
        const { data, error } = await this.supabase
            .from("products")
            .select("*")
            .eq("slug", slug)
            .single();

        if (error) {
            console.error("Error fetching product:", error);
            return null;
        }

        return data;
    }

    /**
     * Get a single product by ID
     */
    async getProductById(id: string): Promise<Product | null> {
        const { data, error } = await this.supabase
            .from("products")
            .select("*")
            .eq("id", id)
            .single();

        if (error) {
            console.error("Error fetching product:", error);
            return null;
        }

        return data;
    }

    /**
     * Get featured products
     */
    async getFeaturedProducts(limit: number = 8): Promise<Product[]> {
        const { data, error } = await this.supabase
            .from("products")
            .select("*")
            .eq("is_featured", true)
            .eq("in_stock", true)
            .limit(limit);

        if (error) {
            console.error("Error fetching featured products:", error);
            return [];
        }

        return data || [];
    }

    /**
     * Get new arrivals
     */
    async getNewArrivals(limit: number = 8): Promise<Product[]> {
        const { data, error } = await this.supabase
            .from("products")
            .select("*")
            .eq("is_new", true)
            .eq("in_stock", true)
            .order("created_at", { ascending: false })
            .limit(limit);

        if (error) {
            console.error("Error fetching new arrivals:", error);
            return [];
        }

        return data || [];
    }

    /**
     * Get sale products
     */
    async getSaleProducts(limit: number = 8): Promise<Product[]> {
        const { data, error } = await this.supabase
            .from("products")
            .select("*")
            .eq("is_sale", true)
            .eq("in_stock", true)
            .limit(limit);

        if (error) {
            console.error("Error fetching sale products:", error);
            return [];
        }

        return data || [];
    }

    /**
     * Get related products based on category
     */
    async getRelatedProducts(
        productId: string,
        category: string,
        limit: number = 4
    ): Promise<Product[]> {
        const { data, error } = await this.supabase
            .from("products")
            .select("*")
            .eq("category", category)
            .eq("in_stock", true)
            .neq("id", productId)
            .limit(limit);

        if (error) {
            console.error("Error fetching related products:", error);
            return [];
        }

        return data || [];
    }

    /**
     * Get products by category
     */
    async getProductsByCategory(
        category: string,
        limit: number = 12
    ): Promise<Product[]> {
        const { data, error } = await this.supabase
            .from("products")
            .select("*")
            .eq("category", category)
            .eq("in_stock", true)
            .limit(limit);

        if (error) {
            console.error("Error fetching products by category:", error);
            return [];
        }

        return data || [];
    }

    /**
     * Search products
     */
    async searchProducts(
        query: string,
        limit: number = 20
    ): Promise<Product[]> {
        const { data, error } = await this.supabase
            .from("products")
            .select("*")
            .ilike("name", `%${query}%`)
            .eq("in_stock", true)
            .limit(limit);

        if (error) {
            console.error("Error searching products:", error);
            return [];
        }

        return data || [];
    }

    /**
     * Get product categories with counts
     */
    async getCategoryCounts(): Promise<Record<string, number>> {
        const { data, error } = await this.supabase
            .from("products")
            .select("category", { count: "exact", head: false });

        if (error) {
            console.error("Error fetching category counts:", error);
            return {};
        }

        const counts: Record<string, number> = {};
        data?.forEach((product) => {
            counts[product.category] = (counts[product.category] || 0) + 1;
        });

        return counts;
    }

    /**
     * Get all unique sizes from products
     */
    async getAllSizes(): Promise<string[]> {
        const { data, error } = await this.supabase
            .from("products")
            .select("sizes");

        if (error) {
            console.error("Error fetching sizes:", error);
            return [];
        }

        const sizesSet = new Set<string>();
        data?.forEach((product) => {
            product.sizes?.forEach((size) => sizesSet.add(size));
        });

        return Array.from(sizesSet).sort();
    }

    /**
     * Get all unique colors from products
     */
    async getAllColors(): Promise<string[]> {
        const { data, error } = await this.supabase
            .from("products")
            .select("colors");

        if (error) {
            console.error("Error fetching colors:", error);
            return [];
        }

        const colorsSet = new Set<string>();
        data?.forEach((product) => {
            product.colors?.forEach((color) => colorsSet.add(color));
        });

        return Array.from(colorsSet).sort();
    }
}

// Admin-only methods (require authentication)
class AdminProductService extends ProductService {
    private getAdminSupabase = async () => {
        const supabase = await createServerSupabaseClient();
        return supabase;
    };

    /**
     * Create a new product (admin only)
     */
    async createProduct(product: ProductInsert): Promise<Product | null> {
        const supabase = await this.getAdminSupabase();
        const { data, error } = await supabase
            .from("products")
            .insert(product)
            .select()
            .single();

        if (error) {
            console.error("Error creating product:", error);
            throw new Error(error.message);
        }

        return data;
    }

    /**
     * Update a product (admin only)
     */
    async updateProduct(
        id: string,
        updates: ProductUpdate
    ): Promise<Product | null> {
        const supabase = await this.getAdminSupabase();
        const { data, error } = await supabase
            .from("products")
            .update(updates)
            .eq("id", id)
            .select()
            .single();

        if (error) {
            console.error("Error updating product:", error);
            throw new Error(error.message);
        }

        return data;
    }

    /**
     * Delete a product (admin only)
     */
    async deleteProduct(id: string): Promise<void> {
        const supabase = await this.getAdminSupabase();
        const { error } = await supabase.from("products").delete().eq("id", id);

        if (error) {
            console.error("Error deleting product:", error);
            throw new Error(error.message);
        }
    }

    /**
     * Bulk update product stock (admin only)
     */
    async bulkUpdateStock(
        updates: { id: string; stock_quantity: number; in_stock: boolean }[]
    ): Promise<void> {
        const supabase = await this.getAdminSupabase();

        for (const update of updates) {
            const { error } = await supabase
                .from("products")
                .update({
                    stock_quantity: update.stock_quantity,
                    in_stock: update.in_stock,
                })
                .eq("id", update.id);

            if (error) {
                console.error("Error updating stock:", error);
                throw new Error(error.message);
            }
        }
    }
}

export const productService = new ProductService();
export const adminProductService = new AdminProductService();
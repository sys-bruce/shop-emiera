"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Search, Edit, Trash2, Eye, MoreHorizontal, Copy, Archive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { createClient } from "@/lib/supabase/client";
import { formatCurrency } from "@/lib/constants/payment";
import type { Database } from "@/types/supabase";

type Product = Database["public"]["Tables"]["products"]["Row"];

export default function AdminProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        setIsLoading(true);
        const supabase = createClient();
        const { data, error } = await supabase
            .from("products")
            .select("*")
            .order("created_at", { ascending: false });

        if (!error && data) {
            setProducts(data);
        }
        setIsLoading(false);
    };

    const handleDeleteProduct = async (id: string) => {
        if (!confirm("Are you sure you want to delete this product?")) return;

        const supabase = createClient();
        const { error } = await supabase.from("products").delete().eq("id", id);

        if (!error) {
            setProducts(products.filter((p) => p.id !== id));
        }
    };

    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const categories = ["all", "dresses", "tops", "bottoms", "sets", "accessories", "shoes"];

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-purple" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-wrap justify-between items-center gap-4">
                <ScrollReveal>
                    <h2 className="text-2xl font-semibold text-brand-purple-deep">Products</h2>
                </ScrollReveal>
                <ScrollReveal delay={100}>
                    <Link href="/admin/products/new">
                        <Button className="bg-brand-purple-dark hover:bg-brand-purple">
                            <Plus className="h-4 w-4 mr-2" />
                            Add Product
                        </Button>
                    </Link>
                </ScrollReveal>
            </div>

            {/* Filters */}
            <ScrollReveal delay={200}>
                <div className="flex flex-wrap gap-4 items-center justify-between">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                    <div className="flex gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3 py-1.5 rounded-full text-sm capitalize transition-colors ${
                                    selectedCategory === cat
                                        ? "bg-brand-purple text-white"
                                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </ScrollReveal>

            {/* Products Table */}
            <ScrollReveal delay={300}>
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="text-left p-4 text-sm font-medium text-gray-500">Product</th>
                                <th className="text-left p-4 text-sm font-medium text-gray-500">Category</th>
                                <th className="text-left p-4 text-sm font-medium text-gray-500">Price</th>
                                <th className="text-left p-4 text-sm font-medium text-gray-500">Stock</th>
                                <th className="text-left p-4 text-sm font-medium text-gray-500">Status</th>
                                <th className="text-right p-4 text-sm font-medium text-gray-500">Actions</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                            {filteredProducts.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gradient-to-br from-brand-lavender to-brand-purple-light rounded-lg flex items-center justify-center text-xl">
                                                👗
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-800">{product.name}</p>
                                                <p className="text-xs text-gray-400">{product.slug}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className="capitalize text-sm">{product.category}</span>
                                    </td>
                                    <td className="p-4">
                                        <span className="font-medium">{formatCurrency(product.price)}</span>
                                        {product.compare_price && (
                                            <span className="text-xs text-gray-400 line-through ml-2">
                          {formatCurrency(product.compare_price)}
                        </span>
                                        )}
                                    </td>
                                    <td className="p-4">
                      <span
                          className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                              product.stock_quantity > 0
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                          }`}
                      >
                        {product.stock_quantity > 0 ? `${product.stock_quantity} in stock` : "Out of stock"}
                      </span>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex gap-1">
                                            {product.is_new && (
                                                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">New</span>
                                            )}
                                            {product.is_sale && (
                                                <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded">Sale</span>
                                            )}
                                            {product.is_featured && (
                                                <span className="px-2 py-0.5 bg-gold-100 text-gold-700 text-xs rounded">Featured</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link href={`/product/${product.slug}`} target="_blank">
                                                <button className="p-1.5 text-gray-400 hover:text-blue-500 transition-colors">
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                            </Link>
                                            <Link href={`/admin/products/edit/${product.id}`}>
                                                <button className="p-1.5 text-gray-400 hover:text-green-500 transition-colors">
                                                    <Edit className="h-4 w-4" />
                                                </button>
                                            </Link>
                                            <button
                                                onClick={() => handleDeleteProduct(product.id)}
                                                className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="text-center py-12">
                            <Package className="h-12 w-12 mx-auto text-gray-300 mb-3" />
                            <p className="text-gray-500">No products found</p>
                            <Link href="/admin/products/new" className="text-brand-purple text-sm mt-2 inline-block">
                                Add your first product →
                            </Link>
                        </div>
                    )}
                </div>
            </ScrollReveal>
        </div>
    );
}
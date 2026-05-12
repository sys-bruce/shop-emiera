import { create } from "zustand";

export interface FilterState {
    // Search
    searchQuery: string;

    // Categories
    categories: string[];

    // Price Range
    priceRange: [number, number];
    minPrice: number;
    maxPrice: number;

    // Sizes
    sizes: string[];

    // Colors
    colors: string[];

    // Sorting
    sortBy: "newest" | "price_asc" | "price_desc" | "popular" | "rating";

    // Availability
    inStockOnly: boolean;
    onSaleOnly: boolean;

    // Pagination
    currentPage: number;
    itemsPerPage: number;

    // Actions
    setSearchQuery: (query: string) => void;
    setCategories: (categories: string[]) => void;
    addCategory: (category: string) => void;
    removeCategory: (category: string) => void;
    toggleCategory: (category: string) => void;
    clearCategories: () => void;

    setPriceRange: (range: [number, number]) => void;
    setMinPrice: (price: number) => void;
    setMaxPrice: (price: number) => void;
    resetPriceRange: () => void;

    setSizes: (sizes: string[]) => void;
    addSize: (size: string) => void;
    removeSize: (size: string) => void;
    toggleSize: (size: string) => void;
    clearSizes: () => void;

    setColors: (colors: string[]) => void;
    addColor: (color: string) => void;
    removeColor: (color: string) => void;
    toggleColor: (color: string) => void;
    clearColors: () => void;

    setSortBy: (sort: FilterState["sortBy"]) => void;
    setInStockOnly: (value: boolean) => void;
    setOnSaleOnly: (value: boolean) => void;
    toggleInStockOnly: () => void;
    toggleOnSaleOnly: () => void;

    setCurrentPage: (page: number) => void;
    nextPage: () => void;
    prevPage: () => void;
    resetPage: () => void;

    resetAllFilters: () => void;

    // Getters
    hasActiveFilters: () => boolean;
    getActiveFilterCount: () => number;
}

const DEFAULT_PRICE_MAX = 10000;

export const useFilterStore = create<FilterState>((set, get) => ({
    // Initial State
    searchQuery: "",
    categories: [],
    priceRange: [0, DEFAULT_PRICE_MAX],
    minPrice: 0,
    maxPrice: DEFAULT_PRICE_MAX,
    sizes: [],
    colors: [],
    sortBy: "newest",
    inStockOnly: false,
    onSaleOnly: false,
    currentPage: 1,
    itemsPerPage: 12,

    // Search Actions
    setSearchQuery: (query) => set({ searchQuery: query, currentPage: 1 }),

    // Category Actions
    setCategories: (categories) => set({ categories, currentPage: 1 }),
    addCategory: (category) => {
        const { categories } = get();
        if (!categories.includes(category)) {
            set({ categories: [...categories, category], currentPage: 1 });
        }
    },
    removeCategory: (category) => {
        set({
            categories: get().categories.filter((c) => c !== category),
            currentPage: 1,
        });
    },
    toggleCategory: (category) => {
        const { categories } = get();
        if (categories.includes(category)) {
            set({ categories: categories.filter((c) => c !== category), currentPage: 1 });
        } else {
            set({ categories: [...categories, category], currentPage: 1 });
        }
    },
    clearCategories: () => set({ categories: [], currentPage: 1 }),

    // Price Actions
    setPriceRange: (range) => set({ priceRange: range, currentPage: 1 }),
    setMinPrice: (price) => {
        const { maxPrice } = get();
        set({ minPrice: price, priceRange: [price, maxPrice], currentPage: 1 });
    },
    setMaxPrice: (price) => {
        const { minPrice } = get();
        set({ maxPrice: price, priceRange: [minPrice, price], currentPage: 1 });
    },
    resetPriceRange: () => set({
        minPrice: 0,
        maxPrice: DEFAULT_PRICE_MAX,
        priceRange: [0, DEFAULT_PRICE_MAX],
        currentPage: 1
    }),

    // Size Actions
    setSizes: (sizes) => set({ sizes, currentPage: 1 }),
    addSize: (size) => {
        const { sizes } = get();
        if (!sizes.includes(size)) {
            set({ sizes: [...sizes, size], currentPage: 1 });
        }
    },
    removeSize: (size) => {
        set({ sizes: get().sizes.filter((s) => s !== size), currentPage: 1 });
    },
    toggleSize: (size) => {
        const { sizes } = get();
        if (sizes.includes(size)) {
            set({ sizes: sizes.filter((s) => s !== size), currentPage: 1 });
        } else {
            set({ sizes: [...sizes, size], currentPage: 1 });
        }
    },
    clearSizes: () => set({ sizes: [], currentPage: 1 }),

    // Color Actions
    setColors: (colors) => set({ colors, currentPage: 1 }),
    addColor: (color) => {
        const { colors } = get();
        if (!colors.includes(color)) {
            set({ colors: [...colors, color], currentPage: 1 });
        }
    },
    removeColor: (color) => {
        set({ colors: get().colors.filter((c) => c !== color), currentPage: 1 });
    },
    toggleColor: (color) => {
        const { colors } = get();
        if (colors.includes(color)) {
            set({ colors: colors.filter((c) => c !== color), currentPage: 1 });
        } else {
            set({ colors: [...colors, color], currentPage: 1 });
        }
    },
    clearColors: () => set({ colors: [], currentPage: 1 }),

    // Sort Actions
    setSortBy: (sortBy) => set({ sortBy, currentPage: 1 }),

    // Availability Actions
    setInStockOnly: (inStockOnly) => set({ inStockOnly, currentPage: 1 }),
    setOnSaleOnly: (onSaleOnly) => set({ onSaleOnly, currentPage: 1 }),
    toggleInStockOnly: () => {
        set({ inStockOnly: !get().inStockOnly, currentPage: 1 });
    },
    toggleOnSaleOnly: () => {
        set({ onSaleOnly: !get().onSaleOnly, currentPage: 1 });
    },

    // Pagination Actions
    setCurrentPage: (page) => set({ currentPage: page }),
    nextPage: () => {
        set({ currentPage: get().currentPage + 1 });
    },
    prevPage: () => {
        const { currentPage } = get();
        if (currentPage > 1) {
            set({ currentPage: currentPage - 1 });
        }
    },
    resetPage: () => set({ currentPage: 1 }),

    // Reset All Filters
    resetAllFilters: () => {
        set({
            searchQuery: "",
            categories: [],
            priceRange: [0, DEFAULT_PRICE_MAX],
            minPrice: 0,
            maxPrice: DEFAULT_PRICE_MAX,
            sizes: [],
            colors: [],
            sortBy: "newest",
            inStockOnly: false,
            onSaleOnly: false,
            currentPage: 1,
        });
    },

    // Getters
    hasActiveFilters: () => {
        const state = get();
        return (
            state.searchQuery !== "" ||
            state.categories.length > 0 ||
            state.sizes.length > 0 ||
            state.colors.length > 0 ||
            state.minPrice > 0 ||
            state.maxPrice < DEFAULT_PRICE_MAX ||
            state.inStockOnly ||
            state.onSaleOnly
        );
    },

    getActiveFilterCount: () => {
        const state = get();
        let count = 0;
        if (state.searchQuery !== "") count++;
        if (state.categories.length > 0) count++;
        if (state.sizes.length > 0) count++;
        if (state.colors.length > 0) count++;
        if (state.minPrice > 0 || state.maxPrice < DEFAULT_PRICE_MAX) count++;
        if (state.inStockOnly) count++;
        if (state.onSaleOnly) count++;
        return count;
    },
}));
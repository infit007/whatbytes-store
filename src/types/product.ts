export type Category = "All" | "Electronics" | "Clothing" | "Home";

export interface Review {
    id: string;
    author: string;
    rating: number;
    comment: string;
    date: string;
}

export interface Product {
    id: string;
    title: string;
    price: number;
    category: Exclude<Category, "All">;
    brand: string;
    rating: number;
    image: string;
    gallery: string[];
    description: string;
    featured?: boolean;
    reviews: Review[];
}

export interface CartItem {
    product: Product;
    quantity: number;
}
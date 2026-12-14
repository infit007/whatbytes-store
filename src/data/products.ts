import { Category, Product } from "../types/product";

export const CATEGORIES: Category[] = ["All", "Electronics", "Clothing", "Home"];
export const BRANDS = ["All", "Aero", "SoundCore", "UrbanWear", "TechPulse"] as const;

export const PRODUCTS: Product[] = [
    {
        id: "running-shoes",
        title: "Running Shoes",
        price: 99,
        category: "Clothing",
        brand: "Aero",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80",
        ],
        description:
            "Lightweight everyday running shoes with responsive foam cushioning and breathable knit upper.",
        reviews: [
            { id: "r1", author: "Aarav S.", rating: 5, comment: "Super comfortable for daily runs.", date: "2026-01-14" },
            { id: "r2", author: "Meera K.", rating: 4, comment: "Great cushioning and sleek design.", date: "2026-02-01" },
        ],
    },
    {
        id: "wireless-headphones",
        title: "Wireless Headphones",
        price: 199,
        category: "Electronics",
        brand: "SoundCore",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
        ],
        description:
            "Over-ear active noise-cancelling wireless headphones with 40-hour battery life and studio-grade audio.",
        reviews: [
            { id: "r3", author: "Rohan V.", rating: 5, comment: "Crisp sound and excellent ANC.", date: "2026-01-22" },
        ],
    },
    {
        id: "backpack",
        title: "Backpack",
        price: 129,
        category: "Clothing",
        brand: "UrbanWear",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
        ],
        description:
            "Minimalist water-resistant commuter backpack with a padded 16-inch laptop compartment.",
        reviews: [],
    },
    {
        id: "smartwatch",
        title: "Smartwatch",
        price: 249,
        category: "Electronics",
        brand: "TechPulse",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
            "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&q=80",
        ],
        description:
            "AMOLED fitness smartwatch with GPS, heart-rate monitoring, sleep insights, and 7-day battery life.",
        reviews: [
            { id: "r4", author: "Priya N.", rating: 5, comment: "Clean display and accurate fitness tracking.", date: "2026-02-11" },
        ],
    },
    {
        id: "sunglasses",
        title: "Sunglasses",
        price: 149,
        category: "Clothing",
        brand: "UrbanWear",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80",
        ],
        description:
            "Polarized UV400 matte black frames designed for all-day comfort and crisp optical clarity.",
        reviews: [],
    },
    {
        id: "digital-camera",
        title: "Digital Camera",
        price: 499,
        category: "Electronics",
        brand: "TechPulse",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80",
        ],
        description:
            "Compact 24MP digital camera featuring fast autofocus, 4K video recording, and interchangeable lens support.",
        reviews: [
            { id: "r5", author: "Kabir M.", rating: 5, comment: "Sharp optics in a very portable body.", date: "2026-03-01" },
        ],
    },
    {
        id: "t-shirt",
        title: "T-shirt",
        price: 29,
        category: "Clothing",
        brand: "UrbanWear",
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
        ],
        description:
            "Soft 100% organic cotton crewneck tee tailored for a relaxed, breathable everyday fit.",
        reviews: [],
    },
    {
        id: "smartphone",
        title: "Smartphone",
        price: 699,
        category: "Electronics",
        brand: "TechPulse",
        rating: 4.5,
        featured: true,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
            "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&q=80",
        ],
        description:
            "Edge-to-edge OLED display smartphone featuring a pro triple-lens camera, 5G connectivity, and all-day battery life.",
        reviews: [
            { id: "r6", author: "Ananya R.", rating: 5, comment: "Fast performance and gorgeous screen.", date: "2026-02-20" },
        ],
    },
];
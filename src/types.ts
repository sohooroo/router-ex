export type Category = "빵" | "케이크·파이" | "구움과자·디저트" | "브런치"

export type Tab = "전체" | Category

export type Menu = {
    id: number;
    name: string;
    category: string;
    price: number;
    emoji: string;
    color: string;
    desc: string;
};

export type CartItem = Menu & { count: number };

export type OrderInfo = { count: number; total: number };
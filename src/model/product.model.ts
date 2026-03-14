import type { Category } from "./category.model";

interface IProduct{
    id: number;
    title: string;
    description: string;
    price: number;
}

export class Product {
    constructor(
        public product: IProduct,
        public discount: number,
        public category: Category,
    ) {}
}
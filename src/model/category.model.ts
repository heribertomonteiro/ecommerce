interface ICategory {
    id: number;
    name: string;
}

export class Category {
    constructor(
        public category: ICategory,
    ) {}
}
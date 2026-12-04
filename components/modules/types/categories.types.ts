export type Category = {
    id: number;
    name: string;
    children: Category[];
};

export type CategoriesResponse = {
    categories: Category[];
};
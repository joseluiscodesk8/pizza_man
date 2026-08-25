export interface Dessert {
  id: string;
  name: string;
  description?: string;
  image?: string;
  categoryId: string;
  price: number;
  available: boolean;
}

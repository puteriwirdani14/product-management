export type Product = {
  id: number;
  name: string;
  price: number;
};

// This temporary data resets whenever the server restarts.
export const products: Product[] = [
  { id: 1, name: "Laptop", price: 3500 },
  { id: 2, name: "Keyboard", price: 150 },
  { id: 3, name: "Mouse", price: 80 },
];

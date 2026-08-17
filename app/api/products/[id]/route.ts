import { NextResponse } from "next/server";
import { products } from "@/lib/products";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const productId = Number(id);
  const productIndex = products.findIndex((product) => product.id === productId);

  if (productIndex === -1) {
    return NextResponse.json(
      { message: "Product not found." },
      { status: 404 },
    );
  }

  products.splice(productIndex, 1);

  return NextResponse.json({ message: "Product deleted." });
}

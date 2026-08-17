import { NextResponse } from "next/server";
import { products } from "@/lib/products";

export async function GET() {
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const price = Number(body.price);

    if (!name) {
      return NextResponse.json(
        { message: "Product name is required." },
        { status: 400 },
      );
    }

    if (!Number.isFinite(price) || price <= 0) {
      return NextResponse.json(
        { message: "Price must be greater than 0." },
        { status: 400 },
      );
    }

    const newProduct = {
      id: Date.now(),
      name,
      price,
    };

    products.push(newProduct);

    return NextResponse.json(newProduct, { status: 201 });
  } catch {
    return NextResponse.json(
      { message: "Invalid request data." },
      { status: 400 },
    );
  }
}

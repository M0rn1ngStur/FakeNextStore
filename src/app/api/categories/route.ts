import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const products = await fetch(`${process.env.API_URL}/products`, {next: { revalidate: 3600 }})
      .then((res) => res.json())

    // Extract unique categories from products
    const categories = Array.from(
      new Set(products.map((p: any) => p.category))
    );
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}
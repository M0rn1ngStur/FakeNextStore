import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ category: string; }>; }
) {
  try {
    const { category } = await params
    const products = await fetch(`${process.env.API_URL}/products`, {next: { revalidate: 3600 }})
      .then((res) => res.json())

    // Extract unique categories from products
    const filteredProducts = products.filter((p: any) => p.category.toLowerCase() === category.toLowerCase());

    return NextResponse.json(filteredProducts);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}
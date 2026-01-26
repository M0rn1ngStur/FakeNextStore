import { useEffect, useState } from "react";

import { z } from 'zod';

const ProductSchema = z.object({
  id: z.number(),
  title: z.string(),
  price: z.number(),
  image: z.string().url(),
  category: z.string(),
  rating: z.object({
    rate: z.number(),
    count: z.number(),
  }),
  description: z.string()
});

export type Product = z.infer<typeof ProductSchema>;

const useGetProductsForCategory = (categoryName: string) => {
  const [data, setData] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setIsLoading(true);
    async function fetchProducts() {
      const res = await fetch(`/api/categories/${categoryName}`);
      const data = await res.json();
      try {
        const parsedData = z.array(ProductSchema).parse(data);
        setData(parsedData);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProducts();
  }, [categoryName]);

  return {data, isLoading};
}

export default useGetProductsForCategory;

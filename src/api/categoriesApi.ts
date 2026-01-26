import { useEffect, useState } from "react";

import { z } from 'zod';

const CategorySchema = z.object({
  category: z.string()
});

type Category = z.infer<typeof CategorySchema>;

const useGetCategories = () => {
  const [data, setData] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    async function fetchProducts() {
      const res = await fetch(`/api/categories`);
      const data = await res.json();
      try {
        const parsedData = z.array(CategorySchema).parse(data);
        setData(parsedData);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return {data, isLoading};
}

export default useGetCategories;

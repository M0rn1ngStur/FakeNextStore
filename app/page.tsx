'use client';
import { useEffect, useState } from 'react';
import Loader from '@/components/Loader';
import PageWrapper from '@/components/PageWrapper';
import { Title, CategoryGrid, CategoryCard } from './styles';

export default function Home() {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/categories')
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
        setLoading(false);
      });
  }, []);

  return (
    <PageWrapper>
      <Title>Shop by Category</Title>
      <CategoryGrid>
        {loading ? (
          <Loader size="100px" />
        ) : (
          categories.map((cat) => (
            <CategoryCard key={cat} href={`/category/${cat}`}>
              {cat.toUpperCase()}
            </CategoryCard>
          ))
        )}
      </CategoryGrid>
    </PageWrapper>
  );
}

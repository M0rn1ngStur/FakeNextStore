'use client';
import Loader from '@/components/Loader';
import PageWrapper from '@/components/PageWrapper';
import { Title, CategoryGrid, CategoryCard } from './styles';
import useGetCategories from '@/api/categoriesApi';

export default function Home() {

  const { data: categories, isLoading: isCategoriesLoading } = useGetCategories();

  return (
    <PageWrapper>
      <Title>Shop by Category</Title>
      <CategoryGrid>
        {isCategoriesLoading ? (
          <Loader size="100px" />
        ) : (
          categories.map(({category}) => (
            <CategoryCard key={category} href={`/category/${category}`}>
              {category}
            </CategoryCard>
          ))  
        )}
      </CategoryGrid>
    </PageWrapper>
  );
}

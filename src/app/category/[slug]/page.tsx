'use client';
import { useCart } from '@/context/CartContext';
import { Header, Grid } from './styles';
import { useParams } from 'next/navigation';
import Loader from '@/components/Loader';
import PageWrapper from '@/components/PageWrapper';
import useGetProductsForCategory from '@/api/productApi';
import CategoryProduct from '@/components/CategoryProduct';

export default function CategoryPage() {
  const { addToCart } = useCart();
  const params = useParams<{ slug: string }>()
  const decodedSlug = decodeURIComponent(params.slug);
  const { data: products, isLoading } = useGetProductsForCategory(decodedSlug);

  const categoryQuantity = products?.reduce((acc, product) => acc + product.rating.count, 0);

  return (
    <PageWrapper>
      <Header>
        <h1>{decodedSlug.toUpperCase()} ({isLoading ? '...' : categoryQuantity})</h1>
      </Header>
      {isLoading ? 
        <Loader size="100px" /> : 
        <Grid>
          {products?.map((product) => (
            <CategoryProduct key={product.id} product={product} addToCart={addToCart} />
          ))}
        </Grid>
      }
    </PageWrapper>
  );
}


'use client';
import { use, useEffect, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Header, Grid, Card, Image, ProductInfo, ProductTitle, Price } from './styles';
import Button from '@/components/Button';
import { useParams } from 'next/navigation';
import Loader from '@/components/Loader';
import PageWrapper from '@/components/PageWrapper';

export default function CategoryPage() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState<any[]>();
  const params = useParams<{ slug: string }>()
  const decodedSlug = decodeURIComponent(params.slug);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/categories/${decodedSlug}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, [decodedSlug]);

  const categoryQuantity = products?.reduce((acc, product) => acc + product.rating.count, 0);

  return (
    <PageWrapper>
      <Header>
        <h1>{decodedSlug.toUpperCase()} ({loading ? '...' : categoryQuantity})</h1>
      </Header>
      {loading ? 
        <Loader size="100px" /> : 
        <Grid>
          {products?.map((product) => (
            <Card key={product.id}>
              <Image src={product.image} alt={product.title} />
              <ProductInfo>
                <ProductTitle>{product.title}</ProductTitle>
                <Price>${product.price.toLocaleString('en', { minimumFractionDigits: 2 })}</Price>
                <Button onClick={() => addToCart(product)} fullwidth={true}>
                  Add to Cart
                </Button>
              </ProductInfo>
            </Card>
          ))}
        </Grid>
      }
    </PageWrapper>
  );
}


'use client';
import { useCart } from '@/context/CartContext';
import Button from '@/components/Button';
import {
  CartContainer,
  List,
  EmptyState,
  SummaryCard,
  TotalRow
} from './styles';
import Loader from '@/components/Loader';
import PageWrapper from '@/components/PageWrapper';
import CartProductView from '@/components/CartItem';

export default function CartPage() {
  const { cart, cartTotal, isLoading } = useCart();

  if (!isLoading && cart.length === 0) {
    return (
      <EmptyState>
        <h2>Your cart is empty</h2>
        <Button onClick={() => window.location.href = '/'}>Go Shopping</Button>
      </EmptyState>
    );
  }

  return (
    <PageWrapper>
      <h1>Shopping Cart</h1>
      {isLoading ?
        <Loader size='100px' /> : 
        <CartContainer>
          <List>
            {cart.map((item) => (
              <CartProductView item={item} />
            ))}
          </List>

          <SummaryCard>
            <h3>Order Summary</h3>
            <TotalRow>
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </TotalRow>
            <Button fullwidth={true}>Checkout Now</Button>
          </SummaryCard>
        </CartContainer>
      }
    </PageWrapper>
  );
}


'use client';
import { useCart } from '@/context/CartContext';
import Button from '@/components/Button';
import {
  EmptyState,
  CartContainer,
  List,
  CartItem,
  ProductImage,
  Details,
  Category,
  Title,
  Rating,
  Description,
  Price,
  Controls,
  QuantitySelector,
  QtyValue,
  Subtotal,
  RemoveLink,
  SummaryCard,
  TotalRow
} from './styles';
import Trashcan from '@/public/trashcan.svg';
import Image from 'next/image';
import Loader from '@/components/Loader';
import PageWrapper from '@/components/PageWrapper';

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, cartTotal, isLoading } = useCart();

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
              <CartItem key={item.id}>
                <ProductImage src={item.image} alt={item.title} />
                
                <Details>
                  <Category>{item.category}</Category>
                  <Title>{item.title}</Title>
                  <Rating>⭐ {item.rating.rate} ({item.rating.count} reviews)</Rating>
                  <Description>{item.description.substring(0, 150)}...</Description>
                  <Price>${item.price.toFixed(2)}</Price>
                </Details>

                <Controls>
                  <QuantitySelector>
                    <Button onClick={() => updateQuantity(item.id, -1)}>-</Button>
                    <QtyValue>{item.quantity}</QtyValue>
                    <Button onClick={() => updateQuantity(item.id, 1)}>+</Button>
                  </QuantitySelector>
                  <Subtotal>Total: ${(item.price * item.quantity).toFixed(2)}</Subtotal>
                  <RemoveLink onClick={() => removeFromCart(item.id)}><Image src={Trashcan} alt="Remove" width={40} height={40} /></RemoveLink>
                </Controls>
              </CartItem>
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


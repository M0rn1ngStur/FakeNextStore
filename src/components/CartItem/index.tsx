import { CartProduct, useCart } from "@/context/CartContext";
import { CartItem, ProductImage, Details, Category, Title, Rating, Description, Price, Controls, QuantitySelector, QtyValue, Subtotal, RemoveLink } from "./styles";
import Button from "@/components/Button";
import Trashcan from "@/assets/trashcan.svg";
import Image from "next/image";

type Props = {
  item: CartProduct
}

const CartProductView = ({ item }: Props) => {
  const { updateQuantity, removeFromCart } = useCart();
  return (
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
        <RemoveLink onClick={() => removeFromCart(item.id)}>
          <Image src={Trashcan} alt="Remove" width={40} height={40} />
        </RemoveLink>
      </Controls>
    </CartItem>
  )
}
export default CartProductView

'use client';

import Image from "next/image";
import { useCart } from '@/context/CartContext';
import Basket from '@/public/basket.svg';
import { Nav, Logo, Links, NavLink, Badge } from './styles';
import Loader from "../Loader";

export default function Navbar() {
  const { cart, isLoading } = useCart();

  return (
    <Nav>
      <Logo href="/">MyStore</Logo>
      <Links>
        <NavLink href="/cart">
          <Image src={Basket} alt={""} width={24} height={24} />
          <Badge>
            {isLoading ? "..." : cart.length}
          </Badge>
        </NavLink>
      </Links>
    </Nav>
  );
}

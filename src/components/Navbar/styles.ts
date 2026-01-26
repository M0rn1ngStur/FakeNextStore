import styled from 'styled-components';
import Link from 'next/link';

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: #222;
  color: white;
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: bold;
  text-decoration: none;
  color: white;
`;

const Links = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  &:hover { opacity: 0.8; }
`;

const Badge = styled.span`
  background: red;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 0.8rem;
`;

export { Nav, Logo, Links, NavLink, Badge };

import styled from "styled-components";
import Link from "next/link";

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 2rem;
  color: var(--color-text);
`;

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
`;

const CategoryCard = styled(Link)`
  padding: 3rem 1rem;
  background: var(--color-secondary);
  border: 2px solid var(--color-border);
  border-radius: 12px;
  text-decoration: none;
  text-align: center;
  color: var(--color-text);
  font-weight: bold;
  font-size: 1.2rem;
  transition: all 0.2s ease-in-out;

  &:hover {
    background: var(--color-primary);
    color: white;
    border-color: var(--color-primary);
  }
`;

export { Title, CategoryGrid, CategoryCard };

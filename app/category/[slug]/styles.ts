import styled from "styled-components";

const Header = styled.div`
  margin-bottom: 2rem;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 1rem;
`;
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 30px;
`;
const Card = styled.div`
  border: 1px solid var(--color-border);
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;
const Image = styled.img`
  height: 200px;
  object-fit: contain;
  padding: 10px;
  background: white;
`;
const ProductInfo = styled.div`
  padding: 1rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
`;
const ProductTitle = styled.h3`
    font-size: 0.9rem;
    height: 35px;
    text-overflow: ellipsis;
    margin-bottom: 0.5rem;
    overflow: hidden;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
`;
const Price = styled.p`
  font-weight: bold;
  color: var(--color-primary);
  margin-bottom: 1rem;
`;


export {
  Header,
  Grid,
  Card,
  Image,
  ProductInfo,
  ProductTitle,
  Price
};
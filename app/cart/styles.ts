import styled from 'styled-components';

const CartContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 2rem;
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const CartItem = styled.div`
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem;
  background: var(--foreground);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  @media (max-width: 650px) { 
    flex-direction: column;
    align-items: center;
  }
`;

const ProductImage = styled.img`
  height: 200px;
  padding: 15px;
  width: 150px;
  object-fit: contain;
  background-color: white;
`;

const Details = styled.div`
  flex: 1;
`;

const Category = styled.span`
  font-size: 0.75rem;
  color: var(--color-text);
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const Title = styled.h3`
  margin: 0.5rem 0;
  font-size: 1.1rem;
`;

const Rating = styled.div`
  font-size: 0.85rem;
  color: #ffa41c;
  margin-bottom: 0.5rem;
`;

const Description = styled.p`
  font-size: 0.85rem;
  color: var(--color-text);
  line-height: 1.4;
  margin-bottom: 1rem;
`;

const Price = styled.div`
  font-size: 1.2rem;
  font-weight: bold;
`;

const Controls = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: space-between;
  min-width: 150px;
  @media (max-width: 650px) {
    width: 100%;
  }
`;

const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 5px;
  border-radius: 8px;
  @media (max-width: 650px) {
    max-width: 150px;
    margin: 0 auto;
  }
`;

const QtyValue = styled.span`
  font-weight: bold;
  width: 20px;
  text-align: center;
`;

const Subtotal = styled.div`
  font-weight: bold;
  margin-top: 10px;
`;

const RemoveLink = styled.button`
  border: none;
  color: var(--color-danger);
  cursor: pointer;
  margin-top: 10px;
  padding: 2.5px 5px;
  background-color: var(--color-danger);
  border-radius: 50%;
  &:hover {
    background-color: var(--color-danger-hover);
  }
`;

const SummaryCard = styled.div`
  background: var(--foreground);
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  height: fit-content;
  position: sticky;
  top: 20px;
`;

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 1.5rem 0;
  font-size: 1.4rem;
  font-weight: bold;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`;

export { 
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
};

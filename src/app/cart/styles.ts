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

export { CartContainer, List, SummaryCard, TotalRow, EmptyState };

'use client';
import styled, { css } from 'styled-components';

// Define the available variants
type ButtonVariant = 'primary' | 'danger';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullwidth?: boolean;
  isLoading?: boolean;
}

const StyledButton = styled.button<ButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  border: 2px solid transparent;
  width: ${(props) => (props.fullwidth ? '100%' : 'auto')};
  gap: 8px;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Variant Logic */
  ${({ variant }) => {
    switch (variant) {
      case 'danger':
        return css`
          background-color: var(--color-danger);
          color: white;
          &:hover:not(:disabled) { background-color: var(--color-danger-hover); }
        `;
      default: // Primary
        return css`
          background-color: var(--color-primary);
          color: white;
          &:hover:not(:disabled) { background-color: var(--color-primary-hover); }
        `;
    }
  }}
`;

const Button = ({ children, isLoading, ...props }: ButtonProps) => {
  return (
    <StyledButton {...props} disabled={props.disabled || isLoading}>
      {isLoading ? 'Loading...' : children}
    </StyledButton>
  );
}

export default Button;

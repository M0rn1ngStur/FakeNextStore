'use client';
import styled, { keyframes } from 'styled-components';

interface LoaderProps {
  size?: string;
}

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const Spinner = styled.div<LoaderProps>`
  width: ${(props) => props.size || '40px'};
  height: ${(props) => props.size || '40px'};
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-top: 3px solid var(--color-primary);
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
  display: block;
  margin: 2rem auto;
`;

export default function Loader(props: LoaderProps) {
  return <Spinner role="status" aria-label="Loading" {...props} />;
}

import { render, screen } from '@testing-library/react';
import App from './App';

test('renders 3D Cube Controls heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/3D Cube Controls/i);
  expect(headingElement).toBeInTheDocument();
});

test('renders Add Sphere button', () => {
  render(<App />);
  const buttonElement = screen.getByText(/Add Sphere/i);
  expect(buttonElement).toBeInTheDocument();
});

test('renders movement controls info', () => {
  render(<App />);
  const controlsElement = screen.getByText(/Movement Controls/i);
  expect(controlsElement).toBeInTheDocument();
});

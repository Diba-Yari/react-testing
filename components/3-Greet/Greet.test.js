import { render, screen } from '@testing-library/react';
import Greet from './Greet'; 

describe('Greet component', () => {
  test('renders correct text when no name prop is passed', () => {
    render(<Greet />);
    const divElement = screen.getByText('hello ', { exact: false });
    expect(divElement).toBeInTheDocument();
  });

  test('renders correct text when name prop is passed', () => {
    const name = 'Alice';
    render(<Greet name={name} />);
    const divElement = screen.getByText(`hello ${name}`);
    expect(divElement).toBeInTheDocument();
  });
});

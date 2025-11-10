import { render, screen } from '@testing-library/react';
import Text from './Text'; // adjust the path if needed

describe('Text component', () => {
  test('renders "Welcome To APS"', () => {
    render(<Text />);
    const paragraphElement = screen.getByText(/Welcome To APS/i);
    expect(paragraphElement).toBeInTheDocument();
  });

  test('renders the heading with the provided headingText prop', () => {
    const headingText = 'Hello World';
    render(<Text headingText={headingText} />);
    const headingElement = screen.getByRole('heading', { name: headingText });
    expect(headingElement).toBeInTheDocument();
  });
});

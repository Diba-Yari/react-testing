import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LiveInput from './LiveInput'; 

describe('LiveInput component', () => {
  test('renders an input element with placeholder "Enter a text"', () => {
    render(<LiveInput />);
    const inputElement = screen.getByPlaceholderText('Enter a text');
    expect(inputElement).toBeInTheDocument();
  });

  test('renders an h2 element', () => {
    render(<LiveInput />);
    const headingElement = screen.getByRole('heading', { level: 2 });
    expect(headingElement).toBeInTheDocument();
  });

  test('h2 updates when user types in the input', async () => {
    render(<LiveInput />);
    const inputElement = screen.getByPlaceholderText('Enter a text');
    const headingElement = screen.getByRole('heading', { level: 2 });

 
    await userEvent.type(inputElement, 'Hello World');

   
    expect(headingElement).toHaveTextContent('Hello World');
  });
});

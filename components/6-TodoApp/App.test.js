// App.test.jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Todo App Integration', () => {
  test('renders a single todo item when the form is submitted once', async () => {
    render(<App />);

    const input = screen.getByPlaceholderText(/add todo/i);
    const button = screen.getByRole('button', { name: /add/i });

    await userEvent.type(input, 'First Todo');
    await userEvent.click(button);

    const todoItems = screen.getAllByRole('listitem');
    expect(todoItems).toHaveLength(1);
    expect(todoItems[0]).toHaveTextContent('First Todo');
  });

  test('renders multiple todo items when the form is submitted multiple times', async () => {
    render(<App />);

    const input = screen.getByPlaceholderText(/add todo/i);
    const button = screen.getByRole('button', { name: /add/i });

    const todos = ['Buy milk', 'Walk dog', 'Learn React'];

    for (const todo of todos) {
      await userEvent.type(input, todo);
      await userEvent.click(button);
      input.value = ''; // پاک کردن input بعد از هر submit
    }

    const todoItems = screen.getAllByRole('listitem');
    expect(todoItems).toHaveLength(todos.length);

    todos.forEach((todo, index) => {
      expect(todoItems[index]).toHaveTextContent(todo);
    });
  });
});

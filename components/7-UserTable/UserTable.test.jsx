import { render, screen, waitFor } from '@testing-library/react';
import UserTable from './UserTable';

beforeEach(() => {
  fetch.resetMocks();
});

describe('UserTable component', () => {
  test('fetches and renders users in a table', async () => {


    const mockUsers = [
      { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123-456' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '987-654' },
    ];

    fetch.mockResponseOnce(JSON.stringify(mockUsers));

    render(<UserTable />);


    const rows = await screen.findAllByTestId('user-row');


    expect(rows).toHaveLength(mockUsers.length);

    
    mockUsers.forEach((user, index) => {
      expect(rows[index]).toHaveTextContent(user.id.toString());
      expect(rows[index]).toHaveTextContent(user.name);
      expect(rows[index]).toHaveTextContent(user.email);
      expect(rows[index]).toHaveTextContent(user.phone);
    });
  });
});

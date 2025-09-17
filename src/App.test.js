import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});

describe('Add Note functionality', () => {
  test('adds a valid note and displays it', () => {
    render(<App />);
    const titleInput = screen.getByPlaceholderText(/title/i);
    const contentInput = screen.getByPlaceholderText(/content/i);
    const addButton = screen.getByRole('button', { name: /add note/i });

    fireEvent.change(titleInput, { target: { value: 'Test Title' } });
    fireEvent.change(contentInput, { target: { value: 'Test Content' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
    expect(titleInput.value).toBe('');
    expect(contentInput.value).toBe('');
  });

  test('shows error if title is empty', () => {
    render(<App />);
    const contentInput = screen.getByPlaceholderText(/content/i);
    const addButton = screen.getByRole('button', { name: /add note/i });

    fireEvent.change(contentInput, { target: { value: 'Test Content' } });
    fireEvent.click(addButton);

    expect(screen.getByText(/both title and content are required/i)).toBeInTheDocument();
  });

  test('shows error if content is empty', () => {
    render(<App />);
    const titleInput = screen.getByPlaceholderText(/title/i);
    const addButton = screen.getByRole('button', { name: /add note/i });

    fireEvent.change(titleInput, { target: { value: 'Test Title' } });
    fireEvent.click(addButton);

    expect(screen.getByText(/both title and content are required/i)).toBeInTheDocument();
  });

  test('shows error if both fields are empty', () => {
    render(<App />);
    const addButton = screen.getByRole('button', { name: /add note/i });
    fireEvent.click(addButton);
    expect(screen.getByText(/both title and content are required/i)).toBeInTheDocument();
  });
});

describe('Delete and Edit Note functionality', () => {
  test('deletes a note when delete button is clicked', () => {
    render(<App />);
    const titleInput = screen.getByPlaceholderText(/title/i);
    const contentInput = screen.getByPlaceholderText(/content/i);
    const addButton = screen.getByRole('button', { name: /add note/i });

    // Add a note
    fireEvent.change(titleInput, { target: { value: 'Delete Me' } });
    fireEvent.change(contentInput, { target: { value: 'To be deleted' } });
    fireEvent.click(addButton);
    expect(screen.getByText('Delete Me')).toBeInTheDocument();

    // Delete the note
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);
    expect(screen.queryByText('Delete Me')).not.toBeInTheDocument();
  });

  test('edits a note and saves changes', () => {
    render(<App />);
    const titleInput = screen.getByPlaceholderText(/title/i);
    const contentInput = screen.getByPlaceholderText(/content/i);
    const addButton = screen.getByRole('button', { name: /add note/i });

    // Add a note
    fireEvent.change(titleInput, { target: { value: 'Edit Me' } });
    fireEvent.change(contentInput, { target: { value: 'Original Content' } });
    fireEvent.click(addButton);
    expect(screen.getByText('Edit Me')).toBeInTheDocument();

    // Click edit
    const editButton = screen.getByRole('button', { name: /edit/i });
    fireEvent.click(editButton);

    // Change title and content
    const editTitleInput = screen.getByPlaceholderText(/title/i);
    const editContentInput = screen.getByPlaceholderText(/content/i);
    fireEvent.change(editTitleInput, { target: { value: 'Edited Title' } });
    fireEvent.change(editContentInput, { target: { value: 'Edited Content' } });

    // Save
    const saveButton = screen.getByRole('button', { name: /save/i });
    fireEvent.click(saveButton);

    expect(screen.getByText('Edited Title')).toBeInTheDocument();
    expect(screen.getByText('Edited Content')).toBeInTheDocument();
    expect(screen.queryByText('Edit Me')).not.toBeInTheDocument();
    expect(screen.queryByText('Original Content')).not.toBeInTheDocument();
  });
});

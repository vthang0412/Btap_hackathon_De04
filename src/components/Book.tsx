import { useState } from "react";
import { Container } from "react-bootstrap";
import BookList from "./BookList";
import BookForm from "./BookForm";
import ConfirmModal from "./ConfirmModal";

export interface Book {
  id: number;
  title: string;
}

function De04() {
  const [books, setBooks] = useState<Book[]>([
    { id: 1, title: "Clean Code" },
  ]);
  const [bookToDelete, setBookToDelete] = useState<number | null>(null);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  const handleAdd = (title: string) => {
    const newBook: Book = { id: books.length ? books[books.length - 1].id + 1 : 1, title };
    setBooks([...books, newBook]);
  };

  const handleUpdate = (title: string) => {
    if (!editingBook) return;
    setBooks(
      books.map((b) =>
        b.id === editingBook.id ? { ...b, title } : b
      )
    );
    setEditingBook(null);
  };

  const handleEditRequest = (book: Book) => {
    setEditingBook(book);
  };

  const handleDeleteRequest = (id: number) => {
    setBookToDelete(id);
  };

  const handleConfirmDelete = () => {
    setBooks(books.filter((b) => b.id !== bookToDelete));
    setBookToDelete(null);
  };

  return (
    <div>
      <header className="bg-dark text-white py-4 text-center">
        <h2>📖 Quản lý sách</h2>
        <p className="mb-0">Quản lý, chỉnh sửa và cập nhật danh sách sách trong hệ thống</p>
      </header>

      <Container className="mt-4">
        <BookForm
          onAdd={handleAdd}
          onUpdate={handleUpdate}
          editingBook={editingBook}
        />

        <BookList
          books={books}
          onDelete={handleDeleteRequest}
          onEdit={handleEditRequest}
        />

        <ConfirmModal
          show={bookToDelete !== null}
          onClose={() => setBookToDelete(null)}
          onConfirm={handleConfirmDelete}
        />
      </Container>
    </div>
  );
}

export default De04;

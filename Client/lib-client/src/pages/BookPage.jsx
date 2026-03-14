import { useState, useEffect } from "react";
import BookForm from "../components/book/BookForm";
import BookTable from "../components/book/BookTable";

import {
  getBooks,
  createBook,
  updateBook,
  deleteBook,
} from "../api/api";

export default function BookPage() {
  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    const data = await getBooks();
    setBooks(data);
  };

  const handleSave = async (form) => {
    if (editBook) {
      await updateBook(editBook.id, form);
      setEditBook(null);
    } else {
      await createBook(form);
    }

    loadBooks();
  };

  const handleEdit = (book) => {
    setEditBook(book);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this book?")) {
      await deleteBook(id);
      loadBooks();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Books</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage your book catalog
        </p>
      </div>

      <BookForm
        onSave={handleSave}
        editBook={editBook}
        onCancelEdit={() => setEditBook(null)}
      />

      <BookTable
        books={books}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
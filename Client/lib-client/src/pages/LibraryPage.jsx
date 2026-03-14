import { useState, useEffect } from "react";

import LibraryForm from "../components/library/LibraryForm";
import LibraryTable from "../components/library/LibraryTable";

import {
  getLibrary,
  createLibrary,
  deleteLibrary,
  getStudents,
  getBooks,
} from "../api/api";

export default function LibraryPage() {
  const [records, setRecords] = useState([]);
  const [students, setStudents] = useState([]);
  const [books, setBooks] = useState([]);

  useEffect(() => {
    loadLibrary();
    loadStudents();
    loadBooks();
  }, []);

  const loadLibrary = async () => {
    const data = await getLibrary();
    setRecords(data);
  };

  const loadStudents = async () => {
    const data = await getStudents();
    setStudents(data);
  };

  const loadBooks = async () => {
    const data = await getBooks();
    setBooks(data);
  };

  const handleSave = async (form) => {
    await createLibrary(form);
    loadLibrary();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this record?")) {
      await deleteLibrary(id);
      loadLibrary();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Library</h1>
        <p className="text-sm text-gray-500 mt-1">
          Track books issued to students
        </p>
      </div>

      <LibraryForm
        onSave={handleSave}
        students={students}
        books={books}
      />

      <LibraryTable
        records={records}
        onDelete={handleDelete}
      />
    </div>
  );
}
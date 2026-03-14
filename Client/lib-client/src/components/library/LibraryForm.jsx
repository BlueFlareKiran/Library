import { useState } from "react";

export default function LibraryForm({ onSave, students, books }) {
  const [form, setForm] = useState({
    studentId: "",
    bookId: "",
    startDate: "",
    endDate: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    if (!form.studentId || !form.bookId || !form.startDate || !form.endDate) {
      alert("All fields are required.");
      return;
    }

    onSave({
      student_id: form.studentId,
      book_id: form.bookId,
      start_date: form.startDate,
      end_date: form.endDate,
    });

    setForm({
      studentId: "",
      bookId: "",
      startDate: "",
      endDate: "",
    });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-base font-semibold text-gray-800 mb-5">
        Issue a Book
      </h2>

      <div className="grid grid-cols-2 gap-x-6 gap-y-4">

        <select
          name="studentId"
          value={form.studentId}
          onChange={handleChange}
          className="border px-3 py-2 rounded-lg"
        >
          <option value="">Select Student</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <select
          name="bookId"
          value={form.bookId}
          onChange={handleChange}
          className="border px-3 py-2 rounded-lg"
        >
          <option value="">Select Book</option>
          {books.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="startDate"
          value={form.startDate}
          onChange={handleChange}
          className="border px-3 py-2 rounded-lg"
        />

        <input
          type="date"
          name="endDate"
          value={form.endDate}
          onChange={handleChange}
          className="border px-3 py-2 rounded-lg"
        />
      </div>

      <button
        onClick={handleSubmit}
        className="mt-6 bg-[#1a1a2e] text-white px-6 py-2 rounded-lg"
      >
        Save
      </button>
    </div>
  );
}
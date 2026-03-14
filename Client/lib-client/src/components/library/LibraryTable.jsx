import { useState } from "react";

export default function LibraryTable({ records, onDelete }) {
  const [search, setSearch] = useState("");

  const filtered = records.filter((r) => {
    const q = search.toLowerCase();
    return (
      r.student_name.toLowerCase().includes(q) ||
      r.book_name.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-3 py-2 rounded-lg mb-4"
      />

      <table className="w-full text-sm">
        <thead>
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Book</th>
            <th>Start</th>
            <th>End</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((r, i) => (
            <tr key={r.id}>
              <td>{i + 1}</td>
              <td>{r.student_name}</td>
              <td>{r.book_name}</td>
              <td>{r.start_date}</td>
              <td>{r.end_date}</td>

              <td>
                <button
                  onClick={() => onDelete(r.id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
import { useState } from "react";

export default function BookTable({ books, onEdit, onDelete }) {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const PER_PAGE = 5;

  const filtered = books.filter((b) => {
    const q = search.toLowerCase();
    return (
      b.name.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q)
    );
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE) || 1;
  const paginated = filtered.slice(
    (currentPage - 1) * PER_PAGE,
    currentPage * PER_PAGE
  );

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-gray-800">Book Table</h2>
        <input
          type="text"
          placeholder="Search name or author..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-56 focus:outline-none focus:ring-2 focus:ring-[#1a1a2e]"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-gray-200">
              {["#", "Name", "Author", "Publication", "Year", "Actions"].map((h) => (
                <th
                  key={h}
                  className="text-left px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-10 text-gray-400 text-sm">
                  No books found
                </td>
              </tr>
            ) : (
              paginated.map((b, i) => (
                <tr key={b.id} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="px-3 py-3 text-gray-600">
                    {(currentPage - 1) * PER_PAGE + i + 1}
                  </td>
                  <td className="px-3 py-3 text-gray-800">{b.name}</td>
                  <td className="px-3 py-3 text-gray-600">{b.author}</td>
                  <td className="px-3 py-3 text-gray-600">{b.publication}</td>
                  <td className="px-3 py-3 text-gray-600">{b.year}</td>
                  <td className="px-3 py-3 flex gap-2">
                    <button
                      onClick={() => onEdit(b)}
                      className="bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-xs font-semibold hover:bg-blue-100 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(b.id)}
                      className="bg-red-50 text-red-600 px-3 py-1 rounded-md text-xs font-semibold hover:bg-red-100 transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end gap-1 mt-4">
        <button
          onClick={() => setCurrentPage((p) => p - 1)}
          disabled={currentPage === 1}
          className="w-8 h-8 rounded-md border border-gray-200 text-gray-600 text-sm disabled:opacity-40 hover:bg-gray-50 transition-colors"
        >
          ‹
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            onClick={() => setCurrentPage(n)}
            className={`w-8 h-8 rounded-md border text-sm font-medium transition-colors ${
              currentPage === n
                ? "bg-[#1a1a2e] text-white border-[#1a1a2e]"
                : "border-gray-200 text-gray-600 hover:bg-gray-50"
            }`}
          >
            {n}
          </button>
        ))}
        <button
          onClick={() => setCurrentPage((p) => p + 1)}
          disabled={currentPage === totalPages}
          className="w-8 h-8 rounded-md border border-gray-200 text-gray-600 text-sm disabled:opacity-40 hover:bg-gray-50 transition-colors"
        >
          ›
        </button>
      </div>
    </div>
  );
}
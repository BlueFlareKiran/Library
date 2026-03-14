import { useState, useEffect } from "react";

export default function BookForm({ onSave, editBook, onCancelEdit }) {
  const [form, setForm] = useState({
    name: "",
    author: "",
    publication: "",
    year: "",
  });

  useEffect(() => {
    if (editBook) {
      setForm({
        name: editBook.name,
        author: editBook.author,
        publication: editBook.publication,
        year: editBook.year,
      });
    }
  }, [editBook]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.author) {
      alert("Name and Author are required.");
      return;
    }
    onSave(form);
    handleCancel();
  };

  const handleCancel = () => {
    setForm({ name: "", author: "", publication: "", year: "" });
    onCancelEdit();
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-base font-semibold text-gray-800 mb-5">
        {editBook ? "Edit Book" : "Add Book"}
      </h2>

      <div className="grid grid-cols-2 gap-x-6 gap-y-4">

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">Book Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Title"
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#1a1a2e]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">Author</label>
          <input
            type="text"
            name="author"
            value={form.author}
            onChange={handleChange}
            placeholder="Author name"
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#1a1a2e]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">Publication</label>
          <input
            type="text"
            name="publication"
            value={form.publication}
            onChange={handleChange}
            placeholder="Publisher"
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#1a1a2e]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">Year</label>
          <input
            type="text"
            name="year"
            value={form.year}
            onChange={handleChange}
            placeholder="e.g. 2023"
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#1a1a2e]"
          />
        </div>

      </div>

      <div className="flex gap-3 mt-6">
        <button
          onClick={handleSubmit}
          className="bg-[#1a1a2e] text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-[#2a2a4e] transition-colors"
        >
          {editBook ? "Update" : "Save"}
        </button>
        <button
          onClick={handleCancel}
          className="border border-gray-300 text-gray-600 px-5 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
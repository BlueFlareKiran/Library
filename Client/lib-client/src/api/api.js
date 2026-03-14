const API = "http://localhost:5000/api";

/* ---------- STUDENTS ---------- */

export const getStudents = async () => {
  const res = await fetch(`${API}/students`);
  return res.json();
};

export const createStudent = async (data) => {
  const res = await fetch(`${API}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateStudent = async (id, data) => {
  const res = await fetch(`${API}/students/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteStudent = async (id) => {
  await fetch(`${API}/students/${id}`, {
    method: "DELETE",
  });
};

/* ---------- BOOKS ---------- */

export const getBooks = async () => {
  const res = await fetch(`${API}/books`);
  return res.json();
};

export const createBook = async (data) => {
  const res = await fetch(`${API}/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateBook = async (id, data) => {
  const res = await fetch(`${API}/books/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteBook = async (id) => {
  await fetch(`${API}/books/${id}`, {
    method: "DELETE",
  });
};

/* ---------- LIBRARY ---------- */

export const getLibrary = async () => {
  const res = await fetch(`${API}/library`);
  return res.json();
};

export const createLibrary = async (data) => {
  const res = await fetch(`${API}/library`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteLibrary = async (id) => {
  await fetch(`${API}/library/${id}`, {
    method: "DELETE",
  });
};
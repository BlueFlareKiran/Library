import sql from "../db.js";

export const getAllBooks = async (req, res) => {
  try {
    const books = await sql`SELECT * FROM books ORDER BY id ASC`;
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createBook = async (req, res) => {
  try {
    const { name, author, publication, year } = req.body;
    const result = await sql`
      INSERT INTO books (name, author, publication, year)
      VALUES (${name}, ${author}, ${publication}, ${year})
      RETURNING *
    `;
    res.status(201).json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, author, publication, year } = req.body;
    const result = await sql`
      UPDATE books
      SET name = ${name}, author = ${author}, publication = ${publication}, year = ${year}
      WHERE id = ${id}
      RETURNING *
    `;
    if (result.length === 0) return res.status(404).json({ error: "Book not found" });
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    await sql`DELETE FROM books WHERE id = ${id}`;
    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
import sql from "../db.js";

export const getAllLibrary = async (req, res) => {
  try {
    const records = await sql`
      SELECT 
        library.id,
        students.name AS student_name,
        books.name AS book_name,
        library.start_date,
        library.end_date
      FROM library
      JOIN students ON library.student_id = students.id
      JOIN books ON library.book_id = books.id
      ORDER BY library.id ASC
    `;
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createLibrary = async (req, res) => {
  try {
    const { student_id, book_id, start_date, end_date } = req.body;
    const result = await sql`
      INSERT INTO library (student_id, book_id, start_date, end_date)
      VALUES (${student_id}, ${book_id}, ${start_date}, ${end_date})
      RETURNING *
    `;
    res.status(201).json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateLibrary = async (req, res) => {
  try {
    const { id } = req.params;
    const { student_id, book_id, start_date, end_date } = req.body;
    const result = await sql`
      UPDATE library
      SET student_id = ${student_id}, book_id = ${book_id}, start_date = ${start_date}, end_date = ${end_date}
      WHERE id = ${id}
      RETURNING *
    `;
    if (result.length === 0) return res.status(404).json({ error: "Record not found" });
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteLibrary = async (req, res) => {
  try {
    const { id } = req.params;
    await sql`DELETE FROM library WHERE id = ${id}`;
    res.json({ message: "Library record deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
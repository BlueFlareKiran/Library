import sql from "../db.js";

export const getAllStudents = async (req, res) => {
  try {
    const students = await sql`SELECT * FROM students ORDER BY id ASC`;
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createStudent = async (req, res) => {
  try {
    const { name, class: studentClass, photo, video } = req.body;
    const result = await sql`
      INSERT INTO students (name, class, photo, video)
      VALUES (${name}, ${studentClass}, ${photo}, ${video})
      RETURNING *
    `;
    res.status(201).json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, class: studentClass, photo, video } = req.body;
    const result = await sql`
      UPDATE students
      SET name = ${name}, class = ${studentClass}, photo = ${photo}, video = ${video}
      WHERE id = ${id}
      RETURNING *
    `;
    if (result.length === 0) return res.status(404).json({ error: "Student not found" });
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    await sql`DELETE FROM students WHERE id = ${id}`;
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
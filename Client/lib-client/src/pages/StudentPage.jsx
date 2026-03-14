import { useState, useEffect } from "react";
import StudentForm from "../components/student/StudentForm";
import StudentTable from "../components/student/StudentTable";

import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../api/api";

export default function StudentPage() {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const data = await getStudents();
    setStudents(data);
  };

  const handleSave = async (form) => {
    if (editStudent) {
      await updateStudent(editStudent.id, form);
      setEditStudent(null);
    } else {
      await createStudent(form);
    }

    loadStudents();
  };

  const handleEdit = (student) => {
    setEditStudent(student);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this student?")) {
      await deleteStudent(id);
      loadStudents();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Students</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage student records
        </p>
      </div>

      <StudentForm
        onSave={handleSave}
        editStudent={editStudent}
        onCancelEdit={() => setEditStudent(null)}
      />

      <StudentTable
        students={students}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
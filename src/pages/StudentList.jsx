import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "../firebase";
import "./StudentList.css"; // Make sure to import the CSS file

export default function StudentList() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const q = query(collection(db, "students"), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);

      setStudents(
        snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }))
      );
    };

    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this student?")) return;
    await deleteDoc(doc(db, "students", id));
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="student-card">
      <h2>Students</h2>

      {students.length === 0 ? (
        <p>No students yet.</p>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Course</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Phone</th>
              <th>Parent</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.age}</td>
                <td>{s.course || "-"}</td>
                <td>{s.marks}</td>
                <td>{s.grade}</td>
                <td>{s.phone}</td>
                <td>{s.parentName}</td>
                <td className="actions">
                  <Link to={`/edit/${s.id}`} className="edit-btn">
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(s.id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

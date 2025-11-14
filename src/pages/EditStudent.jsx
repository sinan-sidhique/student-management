import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import "./EditStudent.css"; // ✅ import external CSS

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    age: "",
    course: "",
    marks: "",
    grade: "",
    phone: "",
    address: "",
    parentName: "",
  });

  const computeGrade = (marks) => {
    if (marks >= 90) return "A+";
    if (marks >= 80) return "A";
    if (marks >= 70) return "B+";
    if (marks >= 60) return "B";
    if (marks >= 50) return "C";
    if (marks >= 40) return "D";
    return "F";
  };

  useEffect(() => {
    const loadData = async () => {
      const ref = doc(db, "students", id);
      const snap = await getDoc(ref);
      if (snap.exists()) setForm(snap.data());
    };
    loadData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "marks") {
      setForm({ ...form, marks: value, grade: computeGrade(Number(value)) });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSave = async () => {
    const ref = doc(db, "students", id);
    await updateDoc(ref, form);
    alert("Student Updated!");
    navigate("/");
  };

  return (
    <div className="form-card">
      <h2>Edit Student</h2>
      <div className="form-table">
        <div className="form-row">
          <div className="form-label">Name</div>
          <div className="form-input">
            <input name="name" value={form.name} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-label">Age</div>
          <div className="form-input">
            <input name="age" value={form.age} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-label">Course</div>
          <div className="form-input">
            <input name="course" value={form.course} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-label">Marks</div>
          <div className="form-input">
            <input
              type="number"
              name="marks"
              value={form.marks}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-label">Grade</div>
          <div className="form-input">
            <input name="grade" value={form.grade} readOnly />
          </div>
        </div>

        <div className="form-row">
          <div className="form-label">Phone</div>
          <div className="form-input">
            <input name="phone" value={form.phone} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-label">Parent Name</div>
          <div className="form-input">
            <input
              name="parentName"
              value={form.parentName}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-label">Address</div>
          <div className="form-input">
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
            ></textarea>
          </div>
        </div>
      </div>

      <button className="save-btn" onClick={handleSave}>
        Save
      </button>
    </div>
  );
}

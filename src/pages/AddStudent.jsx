import React, { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import "./AddStudent.css"; // ✅ import external CSS

const getGrade = (marks) => {
  marks = Number(marks);
  if (marks >= 90) return "A";
  if (marks >= 80) return "B";
  if (marks >= 70) return "C";
  if (marks >= 60) return "D";
  return "F";
};

export default function AddStudent() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");
  const [marks, setMarks] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [parentName, setParentName] = useState("");
  const [admissionNo, setAdmissionNo] = useState("");

  const handleAdd = async () => {
    if (!name || !age || !course || !marks) {
      alert("Please fill in all required fields.");
      return;
    }
    try {
      await addDoc(collection(db, "students"), {
        name,
        age,
        course,
        marks: Number(marks),
        grade: getGrade(marks),
        phone,
        address,
        gender,
        dob,
        parentName,
        admissionNo,
        createdAt: serverTimestamp(),
      });

      alert("Student Added Successfully!");
      setName(""); setAge(""); setCourse(""); setMarks(""); setPhone("");
      setAddress(""); setGender(""); setDob(""); setParentName(""); setAdmissionNo("");
      navigate("/students");
    } catch (error) {
      console.error("Error adding student: ", error);
      alert("Failed to add student. Check console for details.");
    }
  };

  return (
    <div className="form-container">
      <h2>Add Student</h2>
      <div className="form-grid">
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
        <input placeholder="Course" value={course} onChange={(e) => setCourse(e.target.value)} />
        <input placeholder="Marks" type="number" value={marks} onChange={(e) => setMarks(e.target.value)} />
        <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <input placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
        <select value={gender} onChange={(e) => setGender(e.target.value)}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
        <input placeholder="Parent Name" value={parentName} onChange={(e) => setParentName(e.target.value)} />
        <input placeholder="Admission Number" value={admissionNo} onChange={(e) => setAdmissionNo(e.target.value)} />
      </div>
      <button className="add-btn" onClick={handleAdd}>Add Student</button>
    </div>
  );
}

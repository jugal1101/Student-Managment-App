// src/components/StudentForm.js
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./AddStudent.css";

export default function StudentForm() {
  const { id } = useParams(); // if id exists, we are editing
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    roll: "",
    class: "",
    age: "",
    gender: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);

  // Fetch student data if editing
  useEffect(() => {
    if (id) {
      setLoading(true);
      fetch(`http://localhost:3000/students/${id}`)
        .then((res) => res.json())
        .then((data) => setStudent(data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (id) {
        // Edit student
        await fetch(`http://localhost:3000/students/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(student),
        });
        alert("Student updated successfully!");
      } else {
        // Add new student
        await fetch("http://localhost:3000/students", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(student),
        });
        alert("Student added successfully!");
      }
      navigate("/"); // redirect to student list
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="students-container">
      <h2>{id ? "Edit Student" : "Add New Student"}</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <form className="student-form" onSubmit={handleSubmit}>
          <label>
            Name:
            <input
              type="text"
              name="name"
              value={student.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Roll No:
            <input
              type="number"
              name="roll"
              value={student.roll}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Class:
            <input
              type="text"
              name="class"
              value={student.class}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Age:
            <input
              type="number"
              name="age"
              value={student.age}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Gender:
            <select
              name="gender"
              value={student.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </label>

          <label>
            Address:
            <input
              type="text"
              name="address"
              value={student.address}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit" className="btn save-btn">
            {id ? "Update Student" : "Add Student"}
          </button>
        </form>
      )}
    </div>
  );
}

// // src/components/StudentsList.js
// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import "./students.css";

// export default function StudentsList() {
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch students from JSON Server
//   const fetchStudents = async () => {
//     try {
//       const res = await fetch("http://localhost:3000/students");
//       const data = await res.json();
//       setStudents(data);
//     } catch (err) {
//       console.error("Error fetching students:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchStudents();
//   }, []);

//   // Delete student
//   const deleteStudent = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this student?")) return;
//     try {
//       await fetch(`http://localhost:3000/students/${id}`, { method: "DELETE" });
//       setStudents(students.filter((s) => s.id !== id));
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div className="students-container">
//       <h2>All Students</h2>
//       <Link className="btn add-btn" to="/add-student">+ Add New Student</Link>

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <table className="students-table">
//           <thead>
//             <tr>
//               <th>Roll No</th>
//               <th>Name</th>
//               <th>Class</th>
//               <th>Age</th>
//               <th>Gender</th>
//               <th>Address</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {students.map((student) => (
//               <tr key={student.id}>
//                 <td>{student.roll}</td>
//                 <td>{student.name}</td>
//                 <td>{student.class}</td>
//                 <td>{student.age}</td>
//                 <td>{student.gender}</td>
//                 <td>{student.address}</td>
//                 <td>
//                   <Link className="btn edit-btn" to={`/edit-student/${student.id}`}>Edit</Link>
//                   <button className="btn delete-btn" onClick={() => deleteStudent(student.id)}>Delete</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }

// src/components/StudentsList.js
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./students.css";

export default function StudentsList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const res = await fetch("http://localhost:3000/students");
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      console.error("Error fetching students:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Delete student
  const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await fetch(`http://localhost:3000/students/${id}`, { method: "DELETE" });
      setStudents(students.filter((s) => s.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="students-container">
      <h2>All Students</h2>
      <Link className="btn add-btn" to="/add-student">+ Add New Student</Link>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="students-table">
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Name</th>
              <th>Class</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.roll}</td>
                <td>{student.name}</td>
                <td>{student.class}</td>
                <td>{student.age}</td>
                <td>{student.gender}</td>
                <td>{student.address}</td>
                <td>
                  <button className="btn delete-btn" onClick={() => deleteStudent(student.id)}>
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

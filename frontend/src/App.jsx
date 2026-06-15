import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [students, setStudents] = useState([]);

  const addStudent = () => {
    if (name.trim() === "" || email.trim() === "") return;

    const newStudent = {
      name: name,
      email: email,
    };

    setStudents([...students, newStudent]);

    setName("");
    setEmail("");
  };

  const deleteStudent = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={addStudent}>Add Student</button>
      </div>

      <ul>
        {students.map((student, index) => (
          <li key={index}>
            <div>
              <b>{student.name}</b>
              <p>{student.email}</p>
            </div>

            <button className="delete-btn" onClick={() => deleteStudent(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
import { useState } from "react";

const StudentCRUD = () => {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    id: null,
    name: "",
    roll: "",
    department: ""
  });
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.roll || !form.department) return;

    if (isEditing) {
      setStudents(
        students.map((s) => (s.id === form.id ? form : s))
      );
      setIsEditing(false);
    } else {
      setStudents([...students, { ...form, id: Date.now() }]);
    }

    setForm({ id: null, name: "", roll: "", department: "" });
  };

  const handleEdit = (student) => {
    setForm(student);
    setIsEditing(true);
  };

  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student CRUD Application</h2>

      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="roll"
          placeholder="Roll Number"
          value={form.roll}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
        />
        <br /><br />

        <button onClick={handleSubmit}>
          {isEditing ? "Update Student" : "Add Student"}
        </button>
      </div>

      <hr />

      {students.length === 0 && <p>No students added</p>}

      {students.map((s) => (
        <div key={s.id} style={{ marginTop: "10px" }}>
          <strong>{s.name}</strong> | Roll: {s.roll} | Dept: {s.department}
          <br />
          <button onClick={() => handleEdit(s)}>Edit</button>
          <button onClick={() => handleDelete(s)} style={{ marginLeft: "10px" }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default StudentCRUD;

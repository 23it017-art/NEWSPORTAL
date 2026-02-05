import { useState } from "react";
import "../styles/Feedback.css";

function Feedback() {
  const [form, setForm] = useState({ name: "", message: "" });
  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.name.trim() === "" || form.message.trim() === "") {
      alert("Fill all boxes");
      return;
    }

    if (editIndex !== null) {
      const updatedList = [...list];
      updatedList[editIndex] = form;
      setList(updatedList);
      setEditIndex(null);
    } else {
      setList([form, ...list]);
    }

    setForm({ name: "", message: "" });
  };

  const handleDelete = (index) => {
    setList(list.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => {
    setForm(list[index]);
    setEditIndex(index);
  };

  return (
    <div className="container">
      <h2>Feedback Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
        />
        <br />

        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
        />
        <br />

        <button type="submit">
          {editIndex !== null ? "Update" : "Submit"}
        </button>
      </form>

      <h3>Feedback List</h3>

      {list.length === 0 ? (
        <p>No feedback yet</p>
      ) : (
        <table className="feedback-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Message</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.message}</td>
                <td>
                  <button
                    onClick={() => handleEdit(index)}
                    className="edit-btn"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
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

export default Feedback;

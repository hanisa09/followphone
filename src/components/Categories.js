import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Categories.css";


const API_URL = "http://127.0.0.1:8000/api/categories";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchCategories = async () => {
    const res = await axios.get(API_URL);
    setCategories(res.data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`${API_URL}/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post(API_URL, form);
    }
    setForm({ name: "" });
    fetchCategories();
  };

  const handleEdit = (cat) => {
    setForm({ name: cat.name });
    setEditingId(cat.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Yakin hapus kategori?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchCategories();
    }
  };

  const demoCards = [
  {
    id: 1,
    name: "KD (Kabel Data)",
    image: "/kd1.jpg",
  },
  {
    id: 2,
    name: "TC (Satu Set)",
    image: "/tc1.jpg",
  },
  {
    id: 3,
    name: "Headset",
    image: "/hd1.jpg",
  },
  {
    id: 4,
    name: "Case",
    image: "/case1.png",
  },
  {
    id: 5,
    name: "ADT (Adaptor)",
    image: "/adt1.jpg",
  },
  {
    id: 6,
    name: "Flashdisk",
    image: "/fd1.jpeg",
  },
];

  return (
  <div className="container">
    <h2>📁 Category Manager</h2>

    {/* ===== FORM ===== */}
    <div className="card">
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Nama kategori..."
          value={form.name}
          onChange={handleChange}
          required
        />
        <button className="btn btn-primary">
          {editingId ? "Update" : "Tambah"}
        </button>
      </form>
    </div>

    {/* ===== CONTENT ===== */}
    <div className="content-wrapper">
      
      {/* ===== CARD GRID (KIRI) ===== */}
      <div className="category-grid">
        {demoCards.map((card) => (
          <div className="category-card" key={card.id}>
            <img
              src={card.image}
              alt={card.name}
              className="category-image"
            />
            <h4>{card.name}</h4>
          </div>
        ))}
      </div>

      {/* ===== TABLE / LIST (KANAN) ===== */}
      <div className="table-wrapper">
        <div className="card">
          <ul className="list">
            {categories.map((c) => (
              <li key={c.id} className="list-item">
                <span>{c.name}</span>
                <div>
                  <button
                    className="btn edit"
                    onClick={() => handleEdit(c)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn delete"
                    onClick={() => handleDelete(c.id)}
                  >
                    Hapus
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

    </div>
  </div>
);
}

export default Categories;

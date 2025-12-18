import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Products.css";

const API_URL = "http://127.0.0.1:8000/api/products";

function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchProducts = async () => {
    const res = await axios.get(API_URL);
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`${API_URL}/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post(API_URL, form);
    }
    setForm({ name: "", price: "" });
    fetchProducts();
  };

  const handleEdit = (p) => {
    setForm({ name: p.name, price: p.price });
    setEditingId(p.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Hapus produk ini?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchProducts();
    }
  };

  const demoCards = [
    { id: 1, name: "KD (Kabel Data)", image: "/kd1.jpg" },
    { id: 2, name: "TC (Satu Set)", image: "/tc1.jpg" },
    { id: 3, name: "Headset", image: "/hd1.jpg" },
    { id: 4, name: "Case", image: "/case1.png" },
    { id: 5, name: "ADT (Adaptor)", image: "/adt1.jpg" },
    { id: 6, name: "Flashdisk", image: "/fd1.jpeg" },
  ];

  return (
  <div className="page">
    <h2>📦 Product Manager</h2>

    {/* ===== FORM ===== */}
    <div className="card form-card">
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Nama produk..."
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Harga..."
          value={form.price}
          onChange={handleChange}
          required
        />
        <button className="btn btn-primary">
          {editingId ? "Update" : "Tambah"}
        </button>
      </form>
    </div>

    {/* ===== TABLE + CARD ===== */}
<div className="content-wrapper">
  {/* KIRI: TABEL */}
  <div className="table-wrapper">
    <div className="card">
      <table className="table">
        <thead>
          <tr>
            <th>Nama Produk</th>
            <th>Harga</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>Rp {Number(p.price).toLocaleString("id-ID")}</td>
              <td>
                <button className="btn edit" onClick={() => handleEdit(p)}>
                  Edit
                </button>
                <button
                  className="btn delete"
                  onClick={() => handleDelete(p.id)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>

  {/* KANAN: CARD */}
  <aside className="card-grid">
    {demoCards.map((card) => (
      <div className="product-card" key={card.id}>
        <img
          src={card.image}
          alt={card.name}
          className="product-image"
        />
        <h4>{card.name}</h4>
      </div>
    ))}
  </aside>
</div>
</div>
);
}

export default Products;

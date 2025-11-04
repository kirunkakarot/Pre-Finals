import React, { useState, useMemo } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from "react-router-dom";
import Slider from "react-slick";

export default function App() {
  const initialProducts = [
    {
      id: 1,
      name: "Spanish Latte",
      category: "Coffee",
      description: "Smooth espresso with steamed milk and Spanish touches.",
      spec: "16oz", 
      rating: 4.6,
      price: 140,
      stock: 50,
      qty: 0,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSojBKSifXgHN_0JKpY1VobmYWqmpXmzKyIJA&s",
    },
    {
      id: 2,
      name: "Ube Latte",
      category: "Coffee",
      description: "Ube-flavored latte — a sweet purple delight.",
      spec: "16oz",
      rating: 4.4,
      price: 110,
      stock: 50,
      qty: 0,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDj8NcttPjrNeegsqdPsxaQI7wvzx85Rdq_Q&s",
    },
    {
      id: 3,
      name: "Caramel Macchiato",
      category: "Coffee",
      description: "Sweet caramel layered with espresso and milk.",
      spec: "16oz",
      rating: 4.8,
      price: 150,
      stock: 50,
      qty: 0,
      img: "https://scontent.fmnl25-4.fna.fbcdn.net/v/t39.30808-6/493609710_1275366784596429_1430869080181053865_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_ohc=5NMRoOEnegwQ7kNvwE2e_jX&_nc_oc=AdmY2KDBmbx8cdimaJnt7Y-valilKERyPHILk6cDdWnhPfcFl6rSON6gxU1I4t3hxPU&_nc_zt=23&_nc_ht=scontent.fmnl25-4.fna&_nc_gid=lPiyQFGQI277Y1ffbYY2Ow&oh=00_Afi__pfzVWTTnKmchL_b3_k9nXv9-KjVX0ICJEt0e4bxzQ&oe=690FB855",
    },
    {
      id: 4,
      name: "Mineral Water",
      category: "Beverage",
      description: "Refreshing bottled water.",
      spec: "500ml",
      rating: 4.0,
      price: 25,
      stock: 100,
      qty: 0,
      img: "https://asiabrewery.com/cdn/shop/files/SUMMIT-2023-500ML_800x.jpg?v=1742785242",
    },
  ];

  const [products, setProducts] = useState(initialProducts);
  const categories = useMemo(() => ["All", ...Array.from(new Set(products.map((p) => p.category)))], [products]);
  const [filter, setFilter] = useState("All");

  const orderedProducts = products.filter((p) => p.qty > 0);
  const grandTotal = orderedProducts.reduce((sum, p) => sum + p.qty * p.price, 0);

  const confirmCheckout = () => {
  setProducts((prev) =>
    prev.map((p) => {
      if (p.qty > 0) {
        return { ...p, stock: p.stock - p.qty, qty: 0 };
      }
      return p;
    })
  );
  alert("Order confirmed! Thank you!");
};

  const updateQty = (id, change) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const newQty = Math.min(Math.max(p.qty + change, 0), p.stock);
          return { ...p, qty: newQty };
        }
        return p;
      })
    );
  };

  const addProductToList = (newProduct) => {
    const nextId = Math.max(0, ...products.map((p) => p.id)) + 1;
    setProducts((prev) => [...prev, { ...newProduct, id: nextId, qty: 0 }]);
  };

  const clearCart = () => {
    setProducts((prev) => prev.map((p) => ({ ...p, qty: 0 })));
  };

  return (
    <Router>
      <nav className="navbar navbar-expand-md navbar-dark bg-success">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">Cafe</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="menu">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/add">Add Product</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/cart">Cart ({orderedProducts.length})</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container my-4">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                products={products}
                updateQty={updateQty}
                filter={filter}
                setFilter={setFilter}
                categories={categories}
                orderedProducts={orderedProducts}
                grandTotal={grandTotal}
                clearCart={clearCart}
              />
            }
          />
          <Route path="/product/:id" element={<ProductDetail products={products} updateQty={updateQty} />} />
          <Route path="/add" element={<AddProduct addProductToList={addProductToList} />} />
          <Route path="/cart" element={<Cart orderedProducts={orderedProducts} grandTotal={grandTotal} clearCart={clearCart} confirmCheckout={confirmCheckout} />} />
          
        </Routes>
      </div>

      <footer className="footer">
        © 2025 Cafe Store. All rights reserved
      </footer>
    </Router>
  );
}

function Home({ products, updateQty, filter, setFilter, categories, orderedProducts, grandTotal, clearCart }) {
  const sliderImages = [
    "https://www.indiafoodnetwork.in/h-upload/2025/02/25/1484691-pretty-cafes-cover.webp",
    "https://pics.craiyon.com/2023-11-12/JUjJJp3KSLSh98ZSMhCMjw.webp",
    "https://img.freepik.com/premium-photo/coffee-latte-art-vintage-color-tone-filter_1048944-7909508.jpg",
  ];

  const featuredPhotos = [
    "https://cornercoffeestore.com/wp-content/uploads/2021/05/Spanish-latte-milk-and-espresso-500x500.jpg",
    "https://www.bakedbyclaire.com/img/Ube%20Latte.jpg",
    "https://cooktoria.com/wp-content/uploads/2016/02/Caramel-Macchiato-Recipe-sq-1.jpg",
    "https://www.priorlakemn.gov/home/showpublishedimage/1078/637384528077200000",
  ];

  const filtered = products.filter((p) => filter === "All" || p.category === filter);
  const settings = { dots: true, infinite: true, autoplay: true, autoplaySpeed: 2500, arrows: false };

  return (
    <div>
      <Slider {...settings}>
        {sliderImages.map((src, i) => (
          <img key={i} src={src} className="w-100" style={{ height: "350px", objectFit: "cover" }} />
        ))}
      </Slider>

      <div className="row g-4 mt-4">
        {/* Featured Photos tapos Summary */}
        <div className="col-md-5">
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5 className="text-success mb-3">Featured Photos</h5>
              <div className="row g-2">
                {featuredPhotos.map((img, i) => (
                  <div className="col-6" key={i}>
                    <img src={img} className="img-fluid rounded" style={{ height: "120px", objectFit: "cover" }} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="text-success mb-3">Product Summary</h5>
              {orderedProducts.length === 0 ? (
                <p className="text-muted">No items in cart.</p>
              ) : (
                <>
                  <ul className="list-group mb-3">
                    {orderedProducts.map((p) => (
                      <li key={p.id} className="list-group-item d-flex justify-content-between align-items-center">
                        <div>
                          <strong>{p.name}</strong>
                          <br />
                          <small className="text-muted">Qty: {p.qty} × ₱{p.price}</small>
                        </div>
                        <span className="fw-bold text-success">₱{(p.qty * p.price).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="d-flex justify-content-between mb-3">
                    <strong>Total:</strong>
                    <strong className="text-success">₱{grandTotal.toFixed(2)}</strong>
                  </div>
                  <div className="d-flex gap-2">
                    <Link to="/cart" className="btn btn-success flex-fill">Checkout</Link>
                    <button className="btn btn-outline-danger flex-fill" onClick={clearCart}>Clear</button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Product List */}
        <div className="col-md-7">
          <div className="card shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="text-success">Product List</h5>
                <select value={filter} onChange={(e) => setFilter(e.target.value)} className="form-select w-auto">
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="row g-3">
                {filtered.map((p) => (
                  <div key={p.id} className="col-sm-6">
                    <div className={`border rounded p-3 text-center ${p.stock < 5 ? "border-danger" : ""}`}>
                      <img src={p.img} alt={p.name} className="rounded mb-2" style={{ width: "100px", height: "100px", objectFit: "cover" }} />
                      <h6>{p.name}</h6>
                      <p className="mb-1 text-success">₱{p.price}</p>
                      <p className="mb-1 text-muted">Stock: {p.stock - p.qty}</p>
                      {p.stock - p.qty < 10 && (<p className="text-danger fw-bold small mb-1">Low on stock!</p>)}
                      <div className="d-flex justify-content-center align-items-center gap-3 mb-2">
                        <button className="btn btn-outline-success btn-sm" onClick={() => updateQty(p.id, -1)}>-</button>
                        <span className="fw-bold">{p.qty}</span>
                        <button className="btn btn-outline-success btn-sm" onClick={() => updateQty(p.id, 1)}>+</button>
                      </div>
                      <p className="text-muted mb-0">Total: ₱{(p.qty * p.price).toFixed(2)}</p>
                      <Link to={`/product/${p.id}`} className="btn btn-link text-decoration-none">Details</Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductDetail({ products, updateQty }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === Number(id));
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="card shadow-sm p-4">
      <div className="row">
        <div className="col-md-4">
          <img src={product.img} alt={product.name} className="img-fluid rounded" />
        </div>
        <div className="col-md-8">
          <h3 className="text-success">{product.name}</h3>
          <p>{product.description}</p>
          <p>Size: {product.spec}</p>
          <p>Rating: {product.rating}</p>
          <p><strong>Price: ₱{product.price}</strong></p>
          <p>Stock: {product.stock - product.qty}</p>
          {product.stock - product.qty < 10 && (
            <p className="text-danger fw-bold small">Low on stock, Checkout Now!</p>
          )}
          <div className="d-flex gap-2">
            <button className="btn btn-outline-success" onClick={() => updateQty(product.id, -1)}>-</button>
            <span className="fw-bold">{product.qty}</span>
            <button className="btn btn-outline-success" onClick={() => updateQty(product.id, 1)}>+</button>
            <button className="btn btn-success ms-2" onClick={() => { updateQty(product.id, 1); navigate("/cart"); }}>Add & Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AddProduct({ addProductToList }) {
  const [form, setForm] = useState({ img: "", name: "", category: "", description: "", spec: "", price: "", stock: "" });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.category || !form.price || !form.stock) return alert("Fill in required fields!");
    addProductToList({ ...form, price: Number(form.price), stock: Number(form.stock), rating: 0 });
    navigate("/");
  };

  return (
    <div className="card shadow-sm p-4">
      <h4 className="text-success mb-3">Add New Product</h4>
      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-6">
          <label>Product Name</label>
          <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </div>
        <div className="col-md-6">
          <label>Category</label>
          <input className="form-control" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
        </div>
        <div className="col-12">
          <label>Description</label>
          <textarea className="form-control" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}></textarea>
        </div>
        <div className="col-md-6">
          <label>Price</label>
          <input className="form-control" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
        </div>
        <div className="col-md-6">
          <label>Stock</label>
          <input className="form-control" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required />
        </div>
        <div className="col-12">
          <label>Image URL</label>
          <input className="form-control" value={form.img} onChange={(e) => setForm({ ...form, img: e.target.value })} />
        </div>
        <div className="col-12 d-flex gap-2">
          <button type="submit" className="btn btn-success flex-fill">Add Product</button>
          <button type="button" onClick={() => setForm({ img: "", name: "", category: "", description: "", spec: "", price: "", stock: "" })} className="btn btn-outline-danger flex-fill">Reset</button>
        </div>
      </form>
    </div>
  );
}

function Cart({ orderedProducts, grandTotal, clearCart, confirmCheckout }) {
  return (
    <div className="card shadow-sm p-4">
      <h4 className="text-success mb-3">Checkout</h4>
      {orderedProducts.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {orderedProducts.map((p) => (
              <li
                key={p.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  <strong>{p.name}</strong>
                  <br />
                  <small>Qty: {p.qty} × ₱{p.price}</small>
                </div>
                <span>₱{(p.qty * p.price).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="d-flex justify-content-between mb-3">
            <strong>Total:</strong>
            <strong className="text-success">₱{grandTotal.toFixed(2)}</strong>
          </div>
          <div className="d-flex gap-2">
            <button
              className="btn btn-success flex-fill"
              onClick={confirmCheckout}
            >
              Confirm Order
            </button>
            <button
              className="btn btn-outline-danger flex-fill"
              onClick={clearCart}
            >
              Clear
            </button>
          </div>
        </>
      )}
    </div>
  );
}

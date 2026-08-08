import { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// ─── Theme ──────────────────────────────────────────────────────────────────
const T = {
  bg: "#0d1b2a", card: "#112236", nav: "#0a1628",
  blue: "#3b6fd4", blueDark: "#2d57b0", blueLight: "#5589e8",
  teal: "#00c4b4", accent: "#f5a623", danger: "#e53e3e",
  success: "#38a169", white: "#fff", grey: "#718096",
  greyL: "#a0aec0", border: "#1e3a5f", text: "#e2e8f0",
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{font-family:'Nunito',sans-serif;background:${T.bg};color:${T.text};min-height:100vh;}
.fade{animation:fadeIn .3s ease;}
@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
input,select,textarea{background:${T.nav};border:1.5px solid ${T.border};color:${T.white};border-radius:8px;
  padding:10px 14px;font-family:'Nunito',sans-serif;font-size:14px;width:100%;outline:none;transition:.2s;}
input:focus,select:focus,textarea:focus{border-color:${T.blue};box-shadow:0 0 0 3px ${T.blue}33;}
input::placeholder{color:${T.grey};}
select option{background:${T.nav};}
label{font-size:13px;color:${T.greyL};font-weight:600;display:block;margin-bottom:5px;}
.btn{padding:10px 20px;border-radius:8px;border:none;cursor:pointer;font-family:'Nunito',sans-serif;
  font-size:14px;font-weight:700;transition:.18s;display:inline-flex;align-items:center;gap:6px;}
.btn-blue{background:${T.blue};color:#fff;}
.btn-blue:hover{background:${T.blueDark};transform:translateY(-1px);box-shadow:0 4px 14px ${T.blue}55;}
.btn-outline{background:transparent;color:${T.blue};border:2px solid ${T.blue};}
.btn-outline:hover{background:${T.blue}22;}
.btn-danger{background:${T.danger};color:#fff;}
.btn-danger:hover{background:#c53030;}
.btn-success{background:${T.success};color:#fff;}
.btn-success:hover{background:#276749;}
.btn-sm{padding:7px 14px;font-size:13px;}
.btn-xs{padding:5px 10px;font-size:12px;}
.card{background:${T.card};border:1px solid ${T.border};border-radius:14px;padding:24px;}
.topbar{background:${T.nav};border-bottom:1px solid ${T.border};padding:10px 24px;
  display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
.topbar-title{font-weight:800;color:${T.blue};font-size:15px;flex:1;text-align:center;}
table{width:100%;border-collapse:collapse;font-size:13.5px;}
thead{background:${T.nav};}
th{padding:11px 14px;text-align:left;color:${T.greyL};font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.4px;}
td{padding:11px 14px;border-bottom:1px solid ${T.border}33;}
tr:last-child td{border:none;}
tr:hover td{background:${T.nav}55;}
.badge{display:inline-block;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:700;}
.b-blue{background:${T.blue}22;color:${T.blue};}
.b-green{background:${T.success}22;color:${T.success};}
.b-orange{background:${T.accent}22;color:${T.accent};}
.b-red{background:${T.danger}22;color:${T.danger};}
.b-grey{background:#ffffff11;color:${T.greyL};}
::-webkit-scrollbar{width:5px;height:5px;}
::-webkit-scrollbar-thumb{background:${T.border};border-radius:4px;}
.overlay{position:fixed;inset:0;background:#00000088;display:flex;align-items:center;justify-content:center;z-index:100;padding:20px;}
`;

// ─── Shared Helpers ──────────────────────────────────────────────────────────
const F = ({ label, children }) => (
  <div style={{ marginBottom: 15 }}>
    <label>{label}</label>{children}
  </div>
);
const Alert = ({ type, msg, onClose }) => {
  const c = { success: T.success, error: T.danger, info: T.blue }[type] || T.blue;
  return (
    <div style={{ background: c + "22", border: `1px solid ${c}44`, borderRadius: 8, padding: "11px 16px", marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
      <span style={{ color: c }}>{msg}</span>
      {onClose && <button onClick={onClose} style={{ background: "none", border: "none", color: c, cursor: "pointer", fontSize: 16, lineHeight: 1 }}>✕</button>}
    </div>
  );
};

// ─── Sample Data ─────────────────────────────────────────────────────────────
const VENDORS = [
  { id: 1, name: "Royal Catering", category: "Catering", contact: "+1-555-0101", email: "royal@catering.com", rating: 4.8 },
  { id: 2, name: "Bloom Florist", category: "Florist", contact: "+1-555-0202", email: "bloom@florist.com", rating: 4.6 },
  { id: 3, name: "Sparkle Decor", category: "Decoration", contact: "+1-555-0303", email: "sparkle@decor.com", rating: 4.9 },
  { id: 4, name: "LightUp Pro", category: "Lighting", contact: "+1-555-0404", email: "lightup@pro.com", rating: 4.7 },
];

const PRODUCTS_BY_VENDOR = {
  1: [
    { id: 101, name: "Buffet Package A", price: 1200, img: "🍽️" },
    { id: 102, name: "Dinner for 50", price: 2500, img: "🍴" },
    { id: 103, name: "Cocktail Service", price: 800, img: "🥂" },
    { id: 104, name: "Dessert Bar", price: 600, img: "🍰" },
  ],
  2: [
    { id: 201, name: "Rose Centerpiece", price: 350, img: "🌹" },
    { id: 202, name: "Bridal Bouquet", price: 180, img: "💐" },
    { id: 203, name: "Table Garland", price: 120, img: "🌸" },
    { id: 204, name: "Arch Decoration", price: 450, img: "🌺" },
  ],
  3: [
    { id: 301, name: "Balloon Arch", price: 250, img: "🎈" },
    { id: 302, name: "Themed Backdrop", price: 400, img: "🎭" },
    { id: 303, name: "Table Setup", price: 180, img: "🎪" },
    { id: 304, name: "Full Hall Decor", price: 1500, img: "✨" },
  ],
  4: [
    { id: 401, name: "Stage Lighting", price: 900, img: "💡" },
    { id: 402, name: "LED Dance Floor", price: 1200, img: "🌟" },
    { id: 403, name: "Spotlight Set", price: 600, img: "🔦" },
    { id: 404, name: "Fairy Lights", price: 300, img: "🪔" },
  ],
};

const INITIAL_VENDOR_ITEMS = [
  { id: "VI001", name: "Sound System", price: 500, image: "🔊", status: "Available" },
  { id: "VI002", name: "Microphone Set", price: 150, image: "🎤", status: "Requested" },
  { id: "VI003", name: "Projector", price: 300, image: "📽️", status: "Available" },
];

// ─── Auth pages ──────────────────────────────────────────────────────────────
function Login({ onLogin, goSignup }) {
  const [f, setF] = useState({ username: "", password: "", role: "user" });
  const [err, setErr] = useState("");
  const [show, setShow] = useState(false);
  const CREDS = { admin: "admin123", user: "user123", vendor: "vendor123" };
  const submit = () => {
    if (!f.username || !f.password) { setErr("All fields are required."); return; }
    if (f.password !== CREDS[f.role]) { setErr("Invalid credentials."); return; }
    onLogin({ role: f.role, name: f.username });
  };
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: `radial-gradient(ellipse at 50% 30%, ${T.card} 0%, ${T.bg} 70%)`, padding: 20 }}>
      <style>{css}</style>
      <div style={{ width: "100%", maxWidth: 400 }}>
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: `linear-gradient(135deg,${T.blue},${T.teal})`, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 28, marginBottom: 14, boxShadow: `0 10px 30px ${T.blue}55` }}>⚡</div>
          <h1 style={{ fontSize: 26, fontWeight: 800 }}>Event<span style={{ color: T.blue }}>MS</span></h1>
          <p style={{ color: T.grey, fontSize: 13 }}>Technical Event Management System</p>
        </div>
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Sign In</h3>
          {err && <Alert type="error" msg={err} onClose={() => setErr("")} />}
          <F label="Role"><select value={f.role} onChange={e => setF({ ...f, role: e.target.value })}>
            <option value="admin">Administrator</option><option value="user">User</option><option value="vendor">Vendor</option>
          </select></F>
          <F label="Username"><input value={f.username} onChange={e => setF({ ...f, username: e.target.value })} placeholder="Enter username" /></F>
          <F label="Password">
            <div style={{ position: "relative" }}>
              <input type={show ? "text" : "password"} value={f.password} onChange={e => setF({ ...f, password: e.target.value })} placeholder="••••••••" style={{ paddingRight: 40 }} onKeyDown={e => e.key === "Enter" && submit()} />
              <button onClick={() => setShow(!show)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: T.grey, cursor: "pointer" }}>{show ? "🙈" : "👁"}</button>
            </div>
          </F>
          <button className="btn btn-blue" style={{ width: "100%", justifyContent: "center", padding: 12 }} onClick={submit}>Sign In →</button>
          <p style={{ textAlign: "center", marginTop: 14, fontSize: 13, color: T.grey }}>New user? <button onClick={goSignup} style={{ background: "none", border: "none", color: T.blue, cursor: "pointer", fontWeight: 700 }}>Sign Up</button></p>
          <div style={{ marginTop: 14, background: T.nav, borderRadius: 8, padding: "10px 12px", fontSize: 11, color: T.grey }}>
            admin/admin123 &nbsp;·&nbsp; user/user123 &nbsp;·&nbsp; vendor/vendor123
          </div>
        </div>
      </div>
    </div>
  );
}

function SignUp({ goLogin }) {
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [show, setShow] = useState(false);
  const [alert, setAlert] = useState(null);
  const submit = () => {
    if (!f.name || !f.email || !f.password) { setAlert({ type: "error", msg: "All fields are mandatory." }); return; }
    setAlert({ type: "success", msg: "Account created! Please sign in." });
    setTimeout(goLogin, 1500);
  };
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: `radial-gradient(ellipse at 50% 30%, ${T.card} 0%, ${T.bg} 70%)`, padding: 20 }}>
      <style>{css}</style>
      <div style={{ width: "100%", maxWidth: 400 }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, background: `linear-gradient(135deg,${T.blue},${T.teal})`, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 26, marginBottom: 12 }}>📝</div>
          <h1 style={{ fontSize: 22, fontWeight: 800 }}>Create Account</h1>
          <p style={{ color: T.grey, fontSize: 13 }}>Event Management System</p>
        </div>
        <div className="card">
          <div style={{ background: T.blue, borderRadius: 8, padding: "8px 16px", textAlign: "center", marginBottom: 20, fontSize: 13, fontWeight: 600 }}>User Sign Up</div>
          {alert && <Alert type={alert.type} msg={alert.msg} />}
          <F label="Name *"><input value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="Full name" /></F>
          <F label="Email *"><input type="email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} placeholder="email@example.com" /></F>
          <F label="Password *">
            <div style={{ position: "relative" }}>
              <input type={show ? "text" : "password"} value={f.password} onChange={e => setF({ ...f, password: e.target.value })} placeholder="••••••••" style={{ paddingRight: 40 }} />
              <button onClick={() => setShow(!show)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: T.grey, cursor: "pointer" }}>{show ? "🙈" : "👁"}</button>
            </div>
          </F>
          <button className="btn btn-blue" style={{ width: "100%", justifyContent: "center", padding: 12 }} onClick={submit}>Sign Up</button>
          <p style={{ textAlign: "center", marginTop: 14, fontSize: 13, color: T.grey }}>Have account? <button onClick={goLogin} style={{ background: "none", border: "none", color: T.blue, cursor: "pointer", fontWeight: 700 }}>Back to Login</button></p>
        </div>
      </div>
    </div>
  );
}

// ─── Topbar ───────────────────────────────────────────────────────────────────
function Topbar({ title, left = [], right = [], onLogout, cartCount = 0 }) {
  return (
    <div className="topbar">
      {left.map((b, i) => <button key={i} className="btn btn-outline btn-sm" onClick={b.onClick}>{b.label}</button>)}
      <span className="topbar-title">{title}</span>
      {right.map((b, i) => <button key={i} className="btn btn-outline btn-sm" onClick={b.onClick}>{b.label}{b.badge ? <span style={{ background: T.danger, borderRadius: "50%", padding: "1px 5px", fontSize: 11 }}>{b.badge}</span> : null}</button>)}
      {onLogout && <button className="btn btn-danger btn-sm" onClick={onLogout}>Log Out</button>}
    </div>
  );
}

// ─── User Portal ─────────────────────────────────────────────────────────────
function UserPortal({ user, cart, onLogout, setPage, setSelectedVendor }) {
  const [category, setCategory] = useState("");
  const cats = ["Catering", "Florist", "Decoration", "Lighting"];
  const filtered = category ? VENDORS.filter(v => v.category === category) : VENDORS;

  return (
    <div className="fade">
      <style>{css}</style>
      <Topbar title={`WELCOME ${user.name.toUpperCase()}`}
        right={[
          { label: "🛒 Cart", onClick: () => setPage("cart"), badge: cart.length > 0 ? cart.length : null },
          { label: "📋 Guest List", onClick: () => setPage("guest-list") },
          { label: "📦 Order Status", onClick: () => setPage("order-status") },
        ]}
        onLogout={onLogout}
      />
      <div style={{ padding: "20px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22, flexWrap: "wrap" }}>
          <label style={{ margin: 0, color: T.greyL, fontWeight: 700, fontSize: 14 }}>Category:</label>
          <select value={category} onChange={e => setCategory(e.target.value)} style={{ width: 180 }}>
            <option value="">All Categories</option>
            {cats.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        <h2 style={{ fontWeight: 800, marginBottom: 16, fontSize: 18 }}>
          {category ? `${category} Vendors` : "All Vendors"}
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px,1fr))", gap: 16 }}>
          {filtered.map(v => (
            <div key={v.id} className="card" style={{ borderTop: `3px solid ${T.blue}` }}>
              <div style={{ fontSize: 32, marginBottom: 8, textAlign: "center" }}>
                {{ Catering: "🍽️", Florist: "🌸", Decoration: "🎈", Lighting: "💡" }[v.category] || "🏪"}
              </div>
              <h3 style={{ fontWeight: 800, fontSize: 15, marginBottom: 4, textAlign: "center" }}>{v.name}</h3>
              <span className="badge b-blue" style={{ display: "block", textAlign: "center", marginBottom: 10 }}>{v.category}</span>
              <div style={{ fontSize: 12, color: T.grey, marginBottom: 4 }}>📞 {v.contact}</div>
              <div style={{ fontSize: 12, color: T.grey, marginBottom: 12 }}>✉️ {v.email}</div>
              <div style={{ fontSize: 12, color: T.accent, marginBottom: 14 }}>⭐ {v.rating}/5.0</div>
              <button className="btn btn-blue btn-sm" style={{ width: "100%", justifyContent: "center" }}
                onClick={() => { setSelectedVendor(v); setPage("vendor-products"); }}>
                Shop Items
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Vendor Products ──────────────────────────────────────────────────────────
function VendorProducts({ vendor, cart, setCart, setPage, onLogout }) {
  const [alert, setAlert] = useState(null);
  const products = PRODUCTS_BY_VENDOR[vendor.id] || [];
  const addToCart = (p) => {
    const ex = cart.find(c => c.id === p.id);
    if (ex) setCart(cart.map(c => c.id === p.id ? { ...c, qty: c.qty + 1 } : c));
    else setCart([...cart, { ...p, qty: 1, vendorName: vendor.name }]);
    setAlert({ type: "success", msg: `"${p.name}" added to cart!` });
  };
  return (
    <div className="fade">
      <Topbar title={vendor.name}
        left={[{ label: "← Home", onClick: () => setPage("user-portal") }]}
        right={[
          { label: "🛒 Cart", onClick: () => setPage("cart"), badge: cart.length > 0 ? cart.length : null },
        ]}
        onLogout={onLogout}
      />
      <div style={{ padding: "20px 24px" }}>
        {alert && <Alert type={alert.type} msg={alert.msg} onClose={() => setAlert(null)} />}
        <h2 style={{ fontWeight: 800, marginBottom: 16 }}>Products</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px,1fr))", gap: 16 }}>
          {products.map(p => (
            <div key={p.id} className="card" style={{ textAlign: "center" }}>
              <div style={{ fontSize: 40, marginBottom: 10 }}>{p.img}</div>
              <h4 style={{ fontWeight: 700, marginBottom: 6 }}>{p.name}</h4>
              <div style={{ color: T.accent, fontWeight: 800, fontSize: 16, marginBottom: 14 }}>Rs. {p.price}/-</div>
              <button className="btn btn-blue btn-sm" style={{ width: "100%", justifyContent: "center" }} onClick={() => addToCart(p)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Cart ────────────────────────────────────────────────────────────────────
function Cart({ cart, setCart, setPage, onLogout }) {
  const updateQty = (id, qty) => setCart(cart.map(c => c.id === id ? { ...c, qty: Number(qty) } : c));
  const remove = (id) => setCart(cart.filter(c => c.id !== id));
  const grand = cart.reduce((s, c) => s + c.price * c.qty, 0);
  return (
    <div className="fade">
      <Topbar title="Shopping Cart"
        left={[{ label: "← Home", onClick: () => setPage("user-portal") }]}
        right={[
          { label: "🔍 View Product", onClick: () => setPage("user-portal") },
          { label: "📋 Request Item", onClick: () => { } },
          { label: "📦 Product", onClick: () => { } },
        ]}
        onLogout={onLogout}
      />
      <div style={{ padding: "20px 24px" }}>
        {cart.length === 0
          ? <div className="card" style={{ textAlign: "center", padding: 40 }}>
            <div style={{ fontSize: 48, marginBottom: 14 }}>🛒</div>
            <p style={{ color: T.grey }}>Your cart is empty.</p>
            <button className="btn btn-blue" style={{ marginTop: 14 }} onClick={() => setPage("user-portal")}>Browse Vendors</button>
          </div>
          : <>
            <div className="card" style={{ padding: 0, overflow: "hidden", marginBottom: 16 }}>
              <div style={{ overflowX: "auto" }}>
                <table>
                  <thead><tr><th>Image</th><th>Name</th><th>Price</th><th>Quantity</th><th>Total Price</th><th>Action</th></tr></thead>
                  <tbody>
                    {cart.map(c => (
                      <tr key={c.id}>
                        <td><div style={{ width: 44, height: 44, borderRadius: 10, background: T.nav, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{c.img || "📦"}</div></td>
                        <td><div style={{ fontWeight: 600 }}>{c.name}</div><div style={{ fontSize: 11, color: T.grey }}>{c.vendorName}</div></td>
                        <td>Rs. {c.price}/-</td>
                        <td>
                          <select value={c.qty} onChange={e => updateQty(c.id, e.target.value)} style={{ width: 70 }}>
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => <option key={n}>{n}</option>)}
                          </select>
                        </td>
                        <td style={{ fontWeight: 700, color: T.accent }}>Rs. {c.price * c.qty}/-</td>
                        <td><button className="btn btn-danger btn-xs" onClick={() => remove(c.id)}>Remove</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", background: T.blue + "22", borderTop: `1px solid ${T.border}` }}>
                <span style={{ fontWeight: 700, fontSize: 15 }}>Grand Total</span>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontWeight: 800, fontSize: 18, color: T.accent }}>Rs. {grand}/-</span>
                  <button className="btn btn-danger btn-sm" onClick={() => setCart([])}>Delete All</button>
                </div>
              </div>
            </div>
            <button className="btn btn-success" style={{ justifyContent: "center", padding: "13px 32px" }} onClick={() => setPage("checkout")}>
              Proceed to CheckOut →
            </button>
          </>}
      </div>
    </div>
  );
}

// ─── Checkout ────────────────────────────────────────────────────────────────
function Checkout({ cart, setCart, setPage, setOrderData, onLogout }) {
  const [f, setF] = useState({ name: "", number: "", email: "", payment: "Online", address: "", state: "", city: "", pincode: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const up = (k, v) => setF(p => ({ ...p, [k]: v }));
  const validate = () => {
    const e = {};
    if (!f.name) e.name = "Required";
    if (!f.number) e.number = "Required";
    if (!f.email) e.email = "Required";
    if (!f.address) e.address = "Required";
    if (!f.state) e.state = "Required";
    if (!f.city) e.city = "Required";
    if (!f.pincode) e.pincode = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const submit = () => {
    if (!validate()) return;
    setOrderData({ ...f, total, items: cart });
    setSuccess(true);
  };
  if (success) return <SuccessPopup orderData={{ ...f, total }} onContinue={() => { setCart([]); setPage("user-portal"); }} />;
  return (
    <div className="fade">
      <Topbar title="Checkout" left={[{ label: "← Cart", onClick: () => setPage("cart") }]} onLogout={onLogout} />
      <div style={{ padding: "20px 24px", maxWidth: 600, margin: "0 auto" }}>
        <div className="card">
          <div style={{ background: T.blue, borderRadius: 8, padding: "8px 16px", textAlign: "center", marginBottom: 20, fontSize: 14, fontWeight: 700 }}>
            Item — Total: <span style={{ color: "#fff" }}>Rs. {total}/-</span>
          </div>
          <h3 style={{ fontWeight: 800, marginBottom: 18, fontSize: 16 }}>Delivery Details</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <F label="Name *"><input value={f.name} onChange={e => up("name", e.target.value)} placeholder="Full name" /></F>
              {errors.name && <p style={{ color: T.danger, fontSize: 11, marginTop: -10, marginBottom: 10 }}>{errors.name}</p>}
            </div>
            <div>
              <F label="Phone Number *"><input value={f.number} onChange={e => up("number", e.target.value)} placeholder="+91 XXXXX" /></F>
              {errors.number && <p style={{ color: T.danger, fontSize: 11, marginTop: -10, marginBottom: 10 }}>{errors.number}</p>}
            </div>
            <div>
              <F label="E-mail *"><input type="email" value={f.email} onChange={e => up("email", e.target.value)} placeholder="you@email.com" /></F>
              {errors.email && <p style={{ color: T.danger, fontSize: 11, marginTop: -10, marginBottom: 10 }}>{errors.email}</p>}
            </div>
            <div>
              <F label="Payment Method">
                <select value={f.payment} onChange={e => up("payment", e.target.value)}>
                  <option>Online</option><option>Cash on Delivery</option><option>UPI</option><option>Card</option>
                </select>
              </F>
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <F label="Address *"><input value={f.address} onChange={e => up("address", e.target.value)} placeholder="Street address" /></F>
              {errors.address && <p style={{ color: T.danger, fontSize: 11, marginTop: -10, marginBottom: 10 }}>{errors.address}</p>}
            </div>
            <div>
              <F label="State *"><input value={f.state} onChange={e => up("state", e.target.value)} placeholder="State" /></F>
              {errors.state && <p style={{ color: T.danger, fontSize: 11, marginTop: -10, marginBottom: 10 }}>{errors.state}</p>}
            </div>
            <div>
              <F label="City *"><input value={f.city} onChange={e => up("city", e.target.value)} placeholder="City" /></F>
              {errors.city && <p style={{ color: T.danger, fontSize: 11, marginTop: -10, marginBottom: 10 }}>{errors.city}</p>}
            </div>
            <div>
              <F label="Pin Code *"><input value={f.pincode} onChange={e => up("pincode", e.target.value)} placeholder="000000" /></F>
              {errors.pincode && <p style={{ color: T.danger, fontSize: 11, marginTop: -10, marginBottom: 10 }}>{errors.pincode}</p>}
            </div>
          </div>
          <button className="btn btn-success" style={{ width: "100%", justifyContent: "center", padding: 13, marginTop: 6 }} onClick={submit}>
            Order Now ✓
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Success Popup ────────────────────────────────────────────────────────────
function SuccessPopup({ orderData, onContinue }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: `${T.bg}ee`, padding: 20 }}>
      <div className="card fade" style={{ maxWidth: 460, width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>🎉</div>
        <h2 style={{ fontWeight: 800, color: T.success, marginBottom: 6 }}>THANK YOU!</h2>
        <p style={{ color: T.grey, marginBottom: 18, fontSize: 13 }}>Your order has been placed successfully.</p>
        <div style={{ background: T.success, borderRadius: 8, padding: "10px 20px", marginBottom: 20, display: "inline-block", fontWeight: 700, fontSize: 16 }}>
          Total Amount: Rs. {orderData.total}/-
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20, textAlign: "left" }}>
          {[["Name", orderData.name], ["Number", orderData.number], ["E-mail", orderData.email], ["Payment", orderData.payment], ["Address", orderData.address], ["State", orderData.state], ["City", orderData.city], ["Pin Code", orderData.pincode]].map(([k, v]) => (
            <div key={k} style={{ background: T.nav, borderRadius: 8, padding: "10px 14px" }}>
              <div style={{ fontSize: 11, color: T.grey, fontWeight: 600 }}>{k}</div>
              <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>
        <button className="btn btn-blue" style={{ width: "100%", justifyContent: "center", padding: 13 }} onClick={onContinue}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

// ─── Order Status (User) ──────────────────────────────────────────────────────
function OrderStatusUser({ onLogout, setPage }) {
  const orders = [
    { name: "Alice", email: "alice@mail.com", address: "123 Main St", status: "Out For Delivery" },
    { name: "Bob", email: "bob@mail.com", address: "45 Park Ave", status: "Ready for Shipping" },
    { name: "Carol", email: "carol@mail.com", address: "78 Oak Rd", status: "Received" },
  ];
  const badge = s => s === "Out For Delivery" ? <span className="badge b-orange">{s}</span>
    : s === "Ready for Shipping" ? <span className="badge b-blue">{s}</span>
      : <span className="badge b-green">{s}</span>;
  return (
    <div className="fade">
      <Topbar title="User Order Status" left={[{ label: "← Home", onClick: () => setPage("user-portal") }]} onLogout={onLogout} />
      <div style={{ padding: "20px 24px" }}>
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ background: T.blue, padding: "10px 20px", fontWeight: 700, textAlign: "center" }}>User Order Status</div>
          <div style={{ overflowX: "auto" }}>
            <table>
              <thead><tr><th>Name</th><th>E-mail</th><th>Address</th><th>Status</th></tr></thead>
              <tbody>{orders.map((o, i) => <tr key={i}><td>{o.name}</td><td style={{ color: T.grey }}>{o.email}</td><td style={{ color: T.grey }}>{o.address}</td><td>{badge(o.status)}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Guest List ───────────────────────────────────────────────────────────────
function GuestList({ onLogout, setPage }) {
  const [guests, setGuests] = useState([
    { name: "John Doe", email: "john@mail.com", phone: "+1-555-001", status: "Confirmed" },
    { name: "Jane Smith", email: "jane@mail.com", phone: "+1-555-002", status: "Pending" },
  ]);
  const [f, setF] = useState({ name: "", email: "", phone: "" });
  const [alert, setAlert] = useState(null);
  const add = () => {
    if (!f.name || !f.email) { setAlert({ type: "error", msg: "Name and Email required." }); return; }
    setGuests(p => [...p, { ...f, status: "Pending" }]);
    setF({ name: "", email: "", phone: "" });
    setAlert({ type: "success", msg: "Guest added." });
  };
  return (
    <div className="fade">
      <Topbar title="Guest List" left={[{ label: "← Home", onClick: () => setPage("user-portal") }]} onLogout={onLogout} />
      <div style={{ padding: "20px 24px" }}>
        {alert && <Alert type={alert.type} msg={alert.msg} onClose={() => setAlert(null)} />}
        <div className="card" style={{ maxWidth: 480, marginBottom: 20 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 14 }}>Add Guest</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <F label="Name *"><input value={f.name} onChange={e => setF(p => ({ ...p, name: e.target.value }))} placeholder="Guest name" /></F>
            <F label="Email *"><input value={f.email} onChange={e => setF(p => ({ ...p, email: e.target.value }))} placeholder="Email" /></F>
            <F label="Phone"><input value={f.phone} onChange={e => setF(p => ({ ...p, phone: e.target.value }))} placeholder="Phone" /></F>
          </div>
          <button className="btn btn-blue btn-sm" onClick={add}>Add Guest</button>
        </div>
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <table>
            <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Status</th></tr></thead>
            <tbody>{guests.map((g, i) => <tr key={i}><td>{i + 1}</td><td>{g.name}</td><td style={{ color: T.grey }}>{g.email}</td><td style={{ color: T.grey }}>{g.phone}</td>
              <td>{g.status === "Confirmed" ? <span className="badge b-green">{g.status}</span> : <span className="badge b-orange">{g.status}</span>}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Vendor Dashboard ─────────────────────────────────────────────────────────
function VendorDashboard({ user, onLogout }) {
  const [page, setPage] = useState("add-item");
  const [items, setItems] = useState(INITIAL_VENDOR_ITEMS);
  const [updateTarget, setUpdateTarget] = useState(null);
  const [alert, setAlert] = useState(null);

  const nav = [
    { key: "add-item", label: "📦 Add Item" },
    { key: "product-status", label: "📋 Product Status" },
    { key: "request-item", label: "🔔 Request Item" },
  ];

  return (
    <div style={{ minHeight: "100vh" }}>
      <style>{css}</style>
      <div style={{ background: T.blue, padding: "10px 24px", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <span style={{ fontWeight: 800, fontSize: 15 }}>Welcome '{user.name}'</span>
        <div style={{ flex: 1, display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
          {nav.map(n => (
            <button key={n.key} onClick={() => setPage(n.key)}
              style={{
                padding: "6px 16px", borderRadius: 7, border: "none", cursor: "pointer", fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 13,
                background: page === n.key ? "#fff" : "transparent", color: page === n.key ? T.blue : "#fff"
              }}>
              {n.label}
            </button>
          ))}
        </div>
        <button className="btn btn-danger btn-sm" onClick={onLogout}>Log Out</button>
      </div>

      <div style={{ padding: "20px 24px" }}>
        {alert && <Alert type={alert.type} msg={alert.msg} onClose={() => setAlert(null)} />}

        {page === "add-item" && (
          <VendorAddItem items={items} setItems={setItems} setAlert={setAlert} setUpdateTarget={setUpdateTarget} setPage={setPage} />
        )}
        {page === "product-status" && (
          <VendorProductStatus items={items} setItems={setItems} setAlert={setAlert} setUpdateTarget={setUpdateTarget} setPage={setPage} />
        )}
        {page === "request-item" && <VendorRequestItem />}
        {page === "update-status" && updateTarget && (
          <VendorUpdateStatus target={updateTarget} items={items} setItems={setItems} setAlert={setAlert} setPage={setPage} />
        )}
      </div>
    </div>
  );
}

function VendorAddItem({ items, setItems, setAlert }) {
  const [f, setF] = useState({ name: "", price: "", image: "" });
  const [editing, setEditing] = useState(null);

  const submit = () => {
    if (!f.name || !f.price) { setAlert({ type: "error", msg: "Product Name and Price required." }); return; }
    if (editing) {
      setItems(p => p.map(i => i.id === editing ? { ...i, name: f.name, price: f.price, image: f.image } : i));
      setEditing(null);
    } else {
      setItems(p => [...p, { id: "VI00" + (p.length + 1), name: f.name, price: Number(f.price), image: f.image || "📦", status: "Available" }]);
    }
    setF({ name: "", price: "", image: "" });
    setAlert({ type: "success", msg: editing ? "Item updated." : "Item added." });
  };

  const editItem = (item) => { setEditing(item.id); setF({ name: item.name, price: item.price, image: item.image }); };
  const deleteItem = (id) => { setItems(p => p.filter(i => i.id !== id)); setAlert({ type: "info", msg: "Item deleted." }); };

  return (
    <div className="fade">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "start" }}>
        <div className="card">
          <h3 style={{ fontWeight: 800, marginBottom: 16 }}>Add Item</h3>
          <F label="Product Name *"><input value={f.name} onChange={e => setF(p => ({ ...p, name: e.target.value }))} placeholder="Product name" /></F>
          <F label="Product Price *"><input type="number" value={f.price} onChange={e => setF(p => ({ ...p, price: e.target.value }))} placeholder="Price (Rs.)" /></F>
          <F label="Product Image (emoji)"><input value={f.image} onChange={e => setF(p => ({ ...p, image: e.target.value }))} placeholder="📦" /></F>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-blue btn-sm" onClick={submit}>{editing ? "Update" : "Add The Product"}</button>
            {editing && <button className="btn btn-outline btn-sm" onClick={() => { setEditing(null); setF({ name: "", price: "", image: "" }); }}>Cancel</button>}
          </div>
        </div>

        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "12px 16px", fontWeight: 700, borderBottom: `1px solid ${T.border}`, background: T.nav }}>Your Products</div>
          <table>
            <thead><tr><th>Img</th><th>Name</th><th>Price</th><th>Action</th></tr></thead>
            <tbody>
              {items.map(it => (
                <tr key={it.id}>
                  <td style={{ fontSize: 22 }}>{it.image || "📦"}</td>
                  <td>{it.name}</td>
                  <td>Rs. {it.price}/-</td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="btn btn-outline btn-xs" onClick={() => editItem(it)}>Update</button>
                      <button className="btn btn-danger btn-xs" onClick={() => deleteItem(it.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function VendorProductStatus({ items, setItems, setAlert, setUpdateTarget, setPage }) {
  const badge = s => s === "Available" ? <span className="badge b-green">{s}</span>
    : s === "Requested" ? <span className="badge b-orange">{s}</span>
      : <span className="badge b-blue">{s}</span>;
  const del = (id) => { setItems(p => p.filter(i => i.id !== id)); setAlert({ type: "info", msg: "Removed." }); };

  return (
    <div className="fade">
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ background: T.blue, padding: "10px 20px", fontWeight: 700, textAlign: "center" }}>Product Status</div>
        <table>
          <thead><tr><th>Name</th><th>Price</th><th>Address/Note</th><th>Status</th><th>Update</th><th>Delete</th></tr></thead>
          <tbody>
            {items.map(it => (
              <tr key={it.id}>
                <td style={{ fontWeight: 600 }}>{it.name}</td>
                <td>Rs. {it.price}/-</td>
                <td style={{ color: T.grey }}>Warehouse A</td>
                <td>{badge(it.status)}</td>
                <td>
                  <button className="btn btn-outline btn-xs" onClick={() => { setUpdateTarget(it); setPage("update-status"); }}>Update</button>
                </td>
                <td><button className="btn btn-danger btn-xs" onClick={() => del(it.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function VendorUpdateStatus({ target, items, setItems, setAlert, setPage }) {
  const [status, setStatus] = useState("Received");
  const statuses = ["Received", "Ready for Shipping", "Out For Delivery"];
  const submit = () => {
    setItems(items.map(i => i.id === target.id ? { ...i, status } : i));
    setAlert({ type: "success", msg: `Status updated to "${status}".` });
    setPage("product-status");
  };
  return (
    <div className="fade" style={{ maxWidth: 420 }}>
      <div className="card">
        <h3 style={{ fontWeight: 800, marginBottom: 6, textAlign: "center" }}>Update Status</h3>
        <p style={{ color: T.grey, fontSize: 13, textAlign: "center", marginBottom: 20 }}>
          Item: <strong style={{ color: T.white }}>{target.name}</strong> · State will change
        </p>
        <div style={{ background: T.blue, borderRadius: 12, padding: 20, marginBottom: 20 }}>
          {statuses.map(s => (
            <label key={s} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 8px", cursor: "pointer", color: T.white, fontWeight: status === s ? 700 : 400 }}>
              <input type="radio" name="status" checked={status === s} onChange={() => setStatus(s)} style={{ width: 16, height: 16, accentColor: "#fff" }} />
              <span style={{ background: status === s ? "#ffffff33" : "#ffffff11", borderRadius: 6, padding: "6px 14px", flex: 1 }}>{s}</span>
            </label>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-blue" style={{ flex: 1, justifyContent: "center" }} onClick={submit}>Update</button>
          <button className="btn btn-outline" onClick={() => setPage("product-status")}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

function VendorRequestItem() {
  return (
    <div className="fade">
      <h2 style={{ fontWeight: 800, marginBottom: 16 }}>Request Items</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px,1fr))", gap: 14 }}>
        {["Sound System", "Microphone Set", "Projector", "LED Screen"].map((item, i) => (
          <div key={i} className="card" style={{ textAlign: "center", padding: 20 }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>{["🔊", "🎤", "📽️", "📺"][i]}</div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Item {i + 1}</div>
            <div style={{ fontSize: 12, color: T.grey, marginBottom: 12 }}>{item}</div>
            <button className="btn btn-blue btn-xs" style={{ width: "100%", justifyContent: "center" }}>Request</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function UpdateMembership({ members, setMembers, setAlert }) {
  const [memId, setMemId] = useState("");
  const [member, setMember] = useState(null);
  const [plan, setPlan] = useState("6months");

  const searchMember = () => {
    const found = members.find(m => m.id === memId);
    if (!found) {
      setAlert({ type: "error", msg: "Member not found" });
      return;
    }
    setMember(found);
  };

  const extendMembership = () => {
    const updated = members.map(m =>
      m.id === memId
        ? {
          ...m,
          plan:
            plan === "6months"
              ? "6 months"
              : plan === "1year"
                ? "1 year"
                : "2 years",
          status: "Active",
        }
        : m
    );

    setMembers(updated);
    setAlert({ type: "success", msg: "Membership Extended" });
    setMember(null);
    setMemId("");
  };

  const cancelMembership = () => {
    const updated = members.map(m =>
      m.id === memId ? { ...m, status: "Cancelled" } : m
    );

    setMembers(updated);
    setAlert({ type: "info", msg: "Membership Cancelled" });
    setMember(null);
    setMemId("");
  };

  return (
    <div className="card" style={{ marginTop: 20 }}>
      <h3>Update Membership</h3>

      <F label="Membership ID *">
        <input value={memId} onChange={e => setMemId(e.target.value)} />
      </F>

      <button className="btn btn-blue btn-sm" onClick={searchMember}>
        Search
      </button>

      {member && (
        <>
          <p style={{ marginTop: 10 }}>
            <b>{member.name}</b> ({member.email})
          </p>

          <F label="Extend Membership">
            <div style={{ display: "flex", gap: 10 }}>
              {["6months", "1year", "2years"].map(p => (
                <label key={p}>
                  <input
                    type="radio"
                    checked={plan === p}
                    onChange={() => setPlan(p)}
                  />
                  {p === "6months" ? "6 Months" : p === "1year" ? "1 Year" : "2 Years"}
                </label>
              ))}
            </div>
          </F>

          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-success btn-sm" onClick={extendMembership}>
              Extend
            </button>

            <button className="btn btn-danger btn-sm" onClick={cancelMembership}>
              Cancel
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// ─── Admin Panel ──────────────────────────────────────────────────────────────
function AdminPanel({ user, onLogout }) {
  const [tab, setTab] = useState("dashboard");
  const [members, setMembers] = useState([
    { id: "MEM001", name: "Alice Johnson", email: "alice@mail.com", phone: "9999999999", plan: "6 months", status: "Active" },
    { id: "MEM002", name: "Bob Smith", email: "bob@mail.com", phone: "8888888888", plan: "1 year", status: "Active" },
  ]);
  const [addF, setAddF] = useState({ name: "", email: "", phone: "", plan: "6months" });
  const [alert, setAlert] = useState(null);

  const tabs = [
    { key: "dashboard", label: "⊞ Dashboard" },
    { key: "maintenance", label: "⚙ Maintenance" },
    { key: "members", label: "👥 Members" },
    { key: "reports", label: "📊 Reports" },
    { key: "transactions", label: "🔄 Transactions" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <style>{css}</style>
      <div style={{ width: 210, background: T.nav, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "18px 16px", borderBottom: `1px solid ${T.border}` }}>
          <div style={{ fontWeight: 800, fontSize: 16 }}>Event<span style={{ color: T.blue }}>MS</span></div>
          <span className="badge b-blue" style={{ marginTop: 4 }}>ADMIN</span>
        </div>
        <div style={{ flex: 1, padding: "10px 8px" }}>
          {tabs.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              style={{
                width: "100%", display: "flex", alignItems: "center", gap: 8, padding: "10px 10px", borderRadius: 8, border: "none", cursor: "pointer", marginBottom: 2, fontSize: 13, fontFamily: "'Nunito',sans-serif", fontWeight: tab === t.key ? 700 : 500,
                background: tab === t.key ? T.blue + "33" : "transparent", color: tab === t.key ? T.blue : T.greyL
              }}>
              {t.label}
            </button>
          ))}
        </div>
        <div style={{ padding: "10px 8px", borderTop: `1px solid ${T.border}` }}>
          <button onClick={onLogout} style={{ width: "100%", padding: "10px", borderRadius: 8, border: "none", cursor: "pointer", background: "transparent", color: T.grey, fontFamily: "'Nunito',sans-serif", fontWeight: 600 }}>🚪 Logout</button>
        </div>
      </div>

      <div style={{ flex: 1, padding: "24px 28px", overflowY: "auto" }}>
        {alert && <Alert type={alert.type} msg={alert.msg} onClose={() => setAlert(null)} />}

        {tab === "dashboard" && (
          <div className="fade">
            <h2 style={{ fontWeight: 800, marginBottom: 20 }}>Admin Dashboard</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px,1fr))", gap: 14, marginBottom: 24 }}>
              {[["👥", "Members", "142", T.blue], ["🔄", "Transactions", "38", T.accent], ["📊", "Reports", "12", T.success], ["⚙", "Maintenance", "Active", T.teal]].map(([ic, lb, vl, cl]) => (
                <div key={lb} className="card" style={{ borderLeft: `3px solid ${cl}`, padding: 18 }}>
                  <div style={{ fontSize: 26, marginBottom: 6 }}>{ic}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: cl }}>{vl}</div>
                  <div style={{ fontSize: 12, color: T.grey }}>{lb}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "maintenance" && (
          <div className="fade">
            <h2 style={{ fontWeight: 800, marginBottom: 20 }}>Maintenance — <span style={{ color: T.blue, fontSize: 14 }}>Admin Only</span></h2>
            <div className="card" style={{ maxWidth: 500 }}>
              <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Add Membership</h3>
              <F label="Name *"><input value={addF.name} onChange={e => setAddF(p => ({ ...p, name: e.target.value }))} placeholder="Member name" /></F>
              <F label="Email *"><input value={addF.email} onChange={e => setAddF(p => ({ ...p, email: e.target.value }))} placeholder="Email" /></F>
              <F label="Phone *"><input value={addF.phone} onChange={e => setAddF(p => ({ ...p, phone: e.target.value }))} placeholder="Phone" /></F>
              <F label="Plan (default: 6 months)">
                <div style={{ display: "flex", gap: 16, marginTop: 4 }}>
                  {[["6months", "6 Months"], ["1year", "1 Year"], ["2years", "2 Years"]].map(([v, l]) => (
                    <label key={v} style={{ display: "flex", gap: 6, cursor: "pointer", color: T.white, width: "auto" }}>
                      <input type="radio" name="plan" checked={addF.plan === v} onChange={() => setAddF(p => ({ ...p, plan: v }))} style={{ width: "auto", accentColor: T.blue }} /> {l}
                    </label>
                  ))}
                </div>
              </F>
              <button className="btn btn-blue" onClick={() => {
                if (!addF.name || !addF.email || !addF.phone) {
                  setAlert({ type: "error", msg: "All fields required." });
                  return;
                }

                const newMember = {
                  id: "MEM" + String(members.length + 1).padStart(3, "0"),
                  name: addF.name,
                  email: addF.email,
                  phone: addF.phone,
                  plan:
                    addF.plan === "6months"
                      ? "6 months"
                      : addF.plan === "1year"
                        ? "1 year"
                        : "2 years",
                  status: "Active",
                };

                setMembers([...members, newMember]);

                setAddF({ name: "", email: "", phone: "", plan: "6months" });

                setAlert({ type: "success", msg: "Membership Added Successfully" });
              }}>
                Add Member
              </button>


              <UpdateMembership
                members={members}
                setMembers={setMembers}
                setAlert={setAlert}
              />

            </div>
          </div>
        )}

        {tab === "members" && (
          <div className="fade">
            <h2 style={{ fontWeight: 800, marginBottom: 16 }}>Members</h2>
            <div className="card" style={{ padding: 0, overflow: "hidden" }}>
              <table><thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Plan</th><th>Status</th></tr></thead>
                <tbody>{members.map(m => <tr key={m.id}><td style={{ fontFamily: "monospace", fontSize: 12 }}>{m.id}</td><td>{m.name}</td><td style={{ color: T.grey }}>{m.email}</td><td>{m.plan}</td>
                  <td>{m.status === "Active" ? <span className="badge b-green">{m.status}</span> : <span className="badge b-red">{m.status}</span>}</td></tr>)}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "reports" && (
          <div className="fade">
            <h2 style={{ fontWeight: 800, marginBottom: 20 }}>
              Reports Dashboard
            </h2>

            {/* 📊 Prepare Data */}
            {(() => {
              const statusData = [
                {
                  name: "Active",
                  value: members.filter(m => m.status === "Active").length,
                },
                {
                  name: "Cancelled",
                  value: members.filter(m => m.status === "Cancelled").length,
                },
              ];

              const planData = [
                {
                  name: "6 Months",
                  value: members.filter(m => m.plan === "6 months").length,
                },
                {
                  name: "1 Year",
                  value: members.filter(m => m.plan === "1 year").length,
                },
                {
                  name: "2 Years",
                  value: members.filter(m => m.plan === "2 years").length,
                },
              ];

              const COLORS = ["#3b6fd4", "#e53e3e", "#00c4b4"];

              return (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 20,
                  }}
                >
                  {/* 📊 Bar Chart */}
                  <div className="card">
                    <h3 style={{ marginBottom: 10 }}>
                      Membership Status
                    </h3>

                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={statusData}>
                        <XAxis dataKey="name" stroke="#ccc" />
                        <YAxis stroke="#ccc" />
                        <Tooltip />
                        <Bar dataKey="value" fill="#3b6fd4" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* 🥧 Pie Chart */}
                  <div className="card">
                    <h3 style={{ marginBottom: 10 }}>
                      Plan Distribution
                    </h3>

                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={planData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="value"
                          label
                        >
                          {planData.map((entry, index) => (
                            <Cell
                              key={index}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>

                        <Legend />
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {tab === "transactions" && (
          <div className="fade">
            <h2 style={{ fontWeight: 800, marginBottom: 16 }}>Transactions</h2>
            <div className="card" style={{ padding: 0, overflow: "hidden" }}>
              <table><thead><tr><th>ID</th><th>User</th><th>Item</th><th>Date</th><th>Status</th></tr></thead>
                <tbody>
                  <tr><td>TXN001</td><td>Alice</td><td>Buffet Package A</td><td>2026-04-18</td><td><span className="badge b-green">Completed</span></td></tr>
                  <tr><td>TXN002</td><td>Bob</td><td>Rose Centerpiece</td><td>2026-04-20</td><td><span className="badge b-orange">Pending</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("login");
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("user-portal");
  const [cart, setCart] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState(null);

  const onLogin = (u) => { setUser(u); setScreen("app"); setPage(u.role === "vendor" ? "vendor" : u.role === "admin" ? "admin" : "user-portal"); };
  const onLogout = () => { setUser(null); setScreen("login"); setCart([]); };

  if (screen === "login") return <><style>{css}</style><Login onLogin={onLogin} goSignup={() => setScreen("signup")} /></>;
  if (screen === "signup") return <><style>{css}</style><SignUp goLogin={() => setScreen("login")} /></>;

  if (user?.role === "admin") return <AdminPanel user={user} onLogout={onLogout} />;
  if (user?.role === "vendor") return <VendorDashboard user={user} onLogout={onLogout} />;

  // User flow
  return (
    <div style={{ minHeight: "100vh" }}>
      <style>{css}</style>
      {page === "user-portal" && <UserPortal user={user} cart={cart} onLogout={onLogout} setPage={setPage} setSelectedVendor={setSelectedVendor} />}
      {page === "vendor-products" && selectedVendor && <VendorProducts vendor={selectedVendor} cart={cart} setCart={setCart} setPage={setPage} onLogout={onLogout} />}
      {page === "cart" && <Cart cart={cart} setCart={setCart} setPage={setPage} onLogout={onLogout} />}
      {page === "checkout" && <Checkout cart={cart} setCart={setCart} setPage={setPage} onLogout={onLogout} />}
      {page === "order-status" && <OrderStatusUser onLogout={onLogout} setPage={setPage} />}
      {page === "guest-list" && <GuestList onLogout={onLogout} setPage={setPage} />}
    </div>
  );
}

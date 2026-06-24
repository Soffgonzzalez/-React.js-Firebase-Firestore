import { Routes, Route, Navigate } from "react-router";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Home from "./assets/pages/Home";
import UserDetail from "./assets/pages/UserDetail";
import Nav from "./assets/components/Nav";
import Checkout from "./assets/components/Checkout";
import CartView from "./assets/components/CartView";
import AboutMe from "./assets/pages/AboutMe";
import Products from "./assets/pages/Products";

function App() {
  const { user } = useContext(AuthContext);

  if (!user) return (
    <div style={{ backgroundColor: "#111", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#fff" }}>
      <h1 style={{ fontFamily: "Georgia, serif", marginBottom: "2rem" }}>Galería de Arte</h1>
      <button onClick={() => window.location.reload()} style={{ padding: "10px 24px", backgroundColor: "#fff", color: "#000", border: "none", cursor: "pointer" }}>
        Ingresar
      </button>
    </div>
  );

  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/users/:id" element={<UserDetail />} />
        <Route path="/cart" element={<CartView />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/about" element={<AboutMe />} />
      </Routes>
    </>
  );
}

export default App;
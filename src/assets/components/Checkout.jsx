import { useState, useContext } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../services/firebase";
import { CartContext } from "../../context/CartContext";
import { useNavigate } from "react-router";
import { withAuth } from "../../hocs/auth.jsx";


const Checkout = () => {
  const { cart, total, clear } = useContext(CartContext);
  const navigate = useNavigate();

  const [buyer, setBuyer] = useState({});
  const [secondMail, setSecondMail] = useState("");
  const [errors, setErrors] = useState(null);
  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false);

  const buyerData = (e) => {
    setBuyer({ ...buyer, [e.target.name]: e.target.value });
  };

  const terminarCompra = (e) => {
    e.preventDefault();
    if (!buyer.nombre || !buyer.email || !buyer.direccion || !secondMail) {
      setErrors("Por favor completá todos los campos");
    } else if (buyer.email !== secondMail) {
      setErrors("Los correos no coinciden");
    } else {
      setErrors(null);
      setLoading(true);
      const orden = {
        comprador: buyer,
        carrito: cart,
        total: total(),
        fecha: serverTimestamp()
      };
      addDoc(collection(db, "orders"), orden)
        .then((res) => {
          clear();
          setOrderId(res.id);
        })
        .catch((err) => console.log(err))
        .finally(() => setLoading(false));
    }
  };

  if (!cart.length && !orderId) {
    return (
      <div style={{ minHeight: "100vh", backgroundColor: "#111", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#fff" }}>
        <h2>Tu carrito está vacío</h2>
        <button onClick={() => navigate("/home")} style={{ marginTop: "1rem", padding: "10px 24px", backgroundColor: "#fff", color: "#000", border: "none", cursor: "pointer" }}>
          Ver obras
        </button>
      </div>
    );
  }

  if (orderId) {
    return (
      <div style={{ minHeight: "100vh", backgroundColor: "#111", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#fff" }}>
        <h1 style={{ color: "#22c55e" }}>¡Gracias por tu compra!</h1>
        <p style={{ color: "#888" }}>Tu número de orden es:</p>
        <p style={{ fontSize: "1.5rem", fontWeight: "bold" }}>{orderId}</p>
        <button onClick={() => navigate("/home")} style={{ marginTop: "2rem", padding: "12px 24px", backgroundColor: "#fff", color: "#000", border: "none", cursor: "pointer" }}>
          Seguir comprando
        </button>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#111", padding: "2rem", color: "#fff" }}>
      <h1 style={{ textAlign: "center", fontWeight: "300", marginBottom: "2rem" }}>Finalizar Compra</h1>
      <div style={{ maxWidth: "500px", margin: "0 auto", backgroundColor: "#1a1a1a", padding: "2rem", borderRadius: "4px" }}>
        {errors && <p style={{ color: "#ef4444", marginBottom: "1rem" }}>{errors}</p>}
        <form onSubmit={terminarCompra}>
          {[
            { name: "nombre", placeholder: "Nombre completo", type: "text" },
            { name: "email", placeholder: "Email", type: "email" },
            { name: "direccion", placeholder: "Dirección", type: "text" },
          ].map((field) => (
            <input
              key={field.name}
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              onChange={buyerData}
              style={{ width: "100%", padding: "10px", marginBottom: "1rem", backgroundColor: "#111", border: "1px solid #333", color: "#fff", borderRadius: "2px" }}
            />
          ))}
          <input
            type="email"
            placeholder="Repetí tu email"
            onChange={(e) => setSecondMail(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "1.5rem", backgroundColor: "#111", border: "1px solid #333", color: "#fff", borderRadius: "2px" }}
          />
          <div style={{ borderTop: "1px solid #333", paddingTop: "1rem", marginBottom: "1rem" }}>
            <p style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#888" }}>Total:</span>
              <span style={{ fontWeight: "bold" }}>${total()?.toLocaleString()}</span>
            </p>
          </div>
          <button type="submit" disabled={loading} style={{ width: "100%", padding: "14px", backgroundColor: "#fff", color: "#000", border: "none", cursor: "pointer", fontWeight: "bold" }}>
            {loading ? "Procesando..." : "Confirmar Compra"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default withAuth(Checkout);


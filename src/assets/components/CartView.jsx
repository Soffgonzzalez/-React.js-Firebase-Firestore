import { useContext } from "react";
import { Link } from "react-router";
import { CartContext } from "../../context/CartContext";

const CartView = () => {
  const { cart, removeItem, clear, total, totalQuantity } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "60px 20px", maxWidth: "600px", margin: "0 auto" }}>
        <h2 style={{ color: "#333", marginBottom: "16px" }}>Tu carrito está vacío</h2>
        <p style={{ color: "#666", marginBottom: "24px" }}>No hay obras en tu carrito todavía.</p>
        <Link to="/" style={{ display: "inline-block", padding: "12px 24px", backgroundColor: "#2563eb", color: "white", textDecoration: "none", borderRadius: "8px", fontWeight: "500" }}>
          Ver obras
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ color: "#333", marginBottom: "24px" }}>
        Tu Carrito ({totalQuantity()} items)
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {cart.map((item) => (
          <div key={item.id} style={{ display: "flex", alignItems: "center", gap: "16px", padding: "16px", border: "1px solid #ddd", borderRadius: "12px", backgroundColor: "#fff" }}>
            <img src={item.image || item.img || "/placeholder.jpg"} alt={item.name} style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "8px" }} />
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: "0 0 8px", color: "#333" }}>{item.name}</h3>
              <p style={{ margin: "0 0 4px", color: "#666", fontSize: "14px" }}>Precio unitario: ${item.price}</p>
              <p style={{ margin: "0", color: "#666", fontSize: "14px" }}>Cantidad: {item.quantity}</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontWeight: "bold", fontSize: "18px", color: "#2563eb", margin: "0 0 8px" }}>
                ${item.price * item.quantity}
              </p>
              <button onClick={() => removeItem(item.id)} style={{ padding: "8px 16px", backgroundColor: "#ef4444", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "14px" }}>
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "24px", padding: "20px", backgroundColor: "#f8f9fa", borderRadius: "12px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <span style={{ fontSize: "20px", fontWeight: "bold", color: "#333" }}>Total:</span>
          <span style={{ fontSize: "24px", fontWeight: "bold", color: "#2563eb" }}>${total()}</span>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <button onClick={clear} style={{ flex: 1, padding: "12px", backgroundColor: "#6b7280", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: "500" }}>
            Vaciar carrito
          </button>
          <Link to="/checkout" style={{ flex: 2, padding: "12px", backgroundColor: "#2563eb", color: "white", textDecoration: "none", borderRadius: "8px", textAlign: "center", fontSize: "14px", fontWeight: "500" }}>
            Finalizar compra
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartView;

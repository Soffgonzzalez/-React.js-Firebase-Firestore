import { useState, useContext } from "react";
import { CartContext } from "../../context/CartContext";

const Card = ({ personaje }) => {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem, isInCart } = useContext(CartContext);

  if (!personaje) return null;  

  const handleAdd = () => {
    addItem(personaje, quantity);
    setAdded(true);
  }


  const handleQuantityChange = (value) => {
    const newQty = quantity + value;
    if (newQty >= 1 && newQty <= (personaje.stock || 10)) {
      setQuantity(newQty);
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "16px",
        margin: "12px",
        width: "280px",
        backgroundColor: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <img
        src={personaje.image || personaje.img || "/placeholder.jpg"}
        alt={personaje.name || personaje.nombre}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
          borderRadius: "8px",
        }}
      />
      <h3 style={{ margin: "12px 0 8px", color: "#333" }}>
        {personaje.name || personaje.nombre}
      </h3>
      <p style={{ color: "#666", fontSize: "14px", margin: "0 0 8px" }}>
        {personaje.description || personaje.descripcion || "Cuadro decorativo"}
      </p>
      <p style={{ fontWeight: "bold", fontSize: "18px", color: "#2563eb" }}>
        ${personaje.price || personaje.precio}
      </p>

      {!added && !isInCart(personaje.id) ? (
        <div style={{ marginTop: "12px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              marginBottom: "12px",
            }}
          >
            <button
              onClick={() => handleQuantityChange(-1)}
              style={{
                width: "32px",
                height: "32px",
                border: "1px solid #ddd",
                borderRadius: "6px",
                backgroundColor: "#f5f5f5",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              -
            </button>
            <span style={{ fontSize: "16px", fontWeight: "500" }}>
              {quantity}
            </span>
            <button
              onClick={() => handleQuantityChange(1)}
              style={{
                width: "32px",
                height: "32px",
                border: "1px solid #ddd",
                borderRadius: "6px",
                backgroundColor: "#f5f5f5",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              +
            </button>
          </div>
          <button
            onClick={handleAdd}
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "500",
            }}
          >
            Agregar al carrito
          </button>
        </div>
      ) : (
        <div
          style={{
            marginTop: "12px",
            padding: "10px",
            backgroundColor: "#dcfce7",
            borderRadius: "8px",
            textAlign: "center",
            color: "#166534",
          }}
        >
          Agregado al carrito
        </div>
      )}
    </div>
  );
};

export default Card;

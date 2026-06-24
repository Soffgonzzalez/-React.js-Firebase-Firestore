import { useContext } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import { CartContext } from "../../context/CartContext";

const Nav = () => {
  const { user, logout } = useContext(AuthContext);
  const { totalQuantity } = useContext(CartContext);
  const totalItems = totalQuantity();
  return (
    <nav
      style={{
        backgroundColor: "#111",
        padding: "1rem 2rem",
        borderBottom: "1px solid #222",
      }}
    >
      <ul
        style={{
          display: "flex",
          gap: "2rem",
          listStyle: "none",
          margin: 0,
          padding: 0,
          alignItems: "center",
        }}
      >
        <li>
          <NavLink
            to="/home"
            style={{ color: "#ccc", textDecoration: "none" }}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/products"
            style={{ color: "#ccc", textDecoration: "none" }}
          >
            Productos
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            style={{ color: "#ccc", textDecoration: "none" }}
          >
            Sobre mi
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/cart"
            style={{
              color: "#ccc",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              position: "relative",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {totalItems > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-8px",
                  backgroundColor: "#ef4444",
                  color: "white",
                  fontSize: "12px",
                  fontWeight: "bold",
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {totalItems}
              </span>
            )}
          </NavLink>
        </li>
        <li>
          <button
            onClick={logout}
            style={{
              backgroundColor: "transparent",
              border: "1px solid #555",
              color: "#ccc",
              padding: "4px 14px",
              cursor: "pointer",
              transition: "all 0.2s",
              borderRadius: "2px",
            }}
          >
            Logout
          </button>
        </li>
        <li
          style={{
            marginLeft: "auto",
            color: "#666",
            fontSize: "0.85rem",
          }}
        >
          Hola {user?.name} — role: {user?.role}
        </li>
      </ul>
    </nav>
  );
};

export default Nav;


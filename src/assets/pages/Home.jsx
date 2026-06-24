import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext.jsx";
import FetchContainer from "../components/FetchContainer";

const Home = () => {
  const { user } = useContext(AuthContext);

  if (!user) return <p>Cargando...</p>

  return (
    <div style={{ backgroundColor: "#111", minHeight: "100vh", paddingBottom: "3rem" }}>
      <div style={{
        textAlign: "center",
        padding: "4rem 1rem 2rem",
        borderBottom: "1px solid #333"
      }}>
        <p style={{ color: "#aaa", letterSpacing: "4px", fontSize: "0.75rem", textTransform: "uppercase", marginBottom: "1rem" }}>
          Colección exclusiva de Sofía González
        </p>
        <h1 style={{ color: "#fff", fontSize: "3rem", fontFamily: "Georgia, serif", fontWeight: "normal", margin: 0 }}>
          Galería de Arte
        </h1>
        <p style={{ color: "#888", marginTop: "1rem", fontSize: "1rem" }}>
          Obras originales disponibles para adquirir
        </p>
      </div>
      <FetchContainer />
    </div>
  );
};
export default Home;
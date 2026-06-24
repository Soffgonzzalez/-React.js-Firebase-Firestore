import useProducts from "../../hooks/useProducts";
import FetchList from "./FetchList";

const FetchContainer = () => {
    const { products, loading } = useProducts();

    if (loading) return <div style={{ textAlign: "center", padding: "2rem", color: "#aaa" }}>Cargando obras...</div>
    if (products.length === 0) return <div style={{ textAlign: "center", padding: "2rem", color: "#aaa" }}>No hay obras disponibles.</div>

    return <FetchList data={products} />;
};

export default FetchContainer;
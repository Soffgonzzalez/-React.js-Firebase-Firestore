import FetchContainer from "../components/FetchContainer";

const Products = () => {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0a0a0a" }}>
      <h1
        style={{
          textAlign: "center",
          color: "#fff",
          padding: "2rem 0 1rem",
          fontSize: "2rem",
          fontWeight: "300",
        }}
      >
       
      </h1>
      <h2 style={{ textAlign: "center", color: "#ab92e0", marginBottom: "1rem", fontSize: "1.25rem", fontStyle: "italic" }}>
        Aqui encontrarás una selección de obras , disponibles para adquirir. Cada pieza es única y refleja la pasión y creatividad de la artista.
        Explora la colección y encuentra lo que mas te inspire. ¡Gracias por apoyar el arte independiente!
      </h2>

      <FetchContainer />
    </div>
  );

};

export default Products;
import Card from "./Card";

const FetchList = ({ data }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "1.5rem",
        padding: "2rem",
      }}
    >
      {data.map((cuadro) => (
        <Card key={cuadro.id} personaje={cuadro} />
      ))}
    </div>
  );
};

export default FetchList;

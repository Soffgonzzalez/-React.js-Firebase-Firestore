import { useParams } from "react-router";

const UserDetail = () => {
  const { id } = useParams();

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0a0a0a",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        padding: "2rem",
      }}
    >
      <h1 style={{ fontSize: "2rem", fontWeight: "300" }}>
        Usuario: {id}
      </h1>
    </div>
  );
};

export default UserDetail;
const AboutMe = () => {
    return (
        <div style={{ 
            backgroundColor: "#111",
            minHeight: "100vh",
            color: "#fff",
            padding: "4rem 2rem" }}>
            <div style={{  maxWidth: "700px", margin: "0 auto" }}>  
                <p style={{ 
                    color: "#aaa", 
                    letterSpacing: "4px", 
                    fontSize: "0.75rem", 
                    textTransform: "uppercase", 
                    marginBottom: "1rem" }}> La Artista
                </p>
                <h1 style={{ 
                    fontSize: "2.5rem", 
                    fontFamily: "Georgia, serif",
                    fontWeight: "normal",
                    marginBottom: "1rem" }}> Sobre mi
                </h1>
                <p style={{ color: "#888", fontSize: "1.1rem", lineHeight: "1.6" }}>
                    Soy Sofía González, una artista apasionada por la pintura y el arte contemporáneo, orientado a pinturas con acrilico.
                    Utilizando técnicas mixtas para crear piezas que invitan a la reflexión y a la conexión emocional. A través de mis obras, 
                    busco transmitir la belleza efímera de la vida y la complejidad de las emociones humanas.
                </p>
            </div>
        </div>
    );
}
export default AboutMe;
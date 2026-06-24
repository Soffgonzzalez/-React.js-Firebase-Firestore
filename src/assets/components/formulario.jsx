import React, { useState, useRef } from 'react';

// Componente reutilizable InputField
function InputField({ label, value, onChange, inputRef }) {
  return (
    <div>
      <label>{label}:</label>
      <input
        type="text"
        value={value}
        onChange={onChange}
        ref={inputRef}
      />
    </div>
  );
}

// Componente principal Formulario
export default function Formulario() {
  // Estados
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  // Referencia
  const nombreRef = useRef(null);

  // Manejo del submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación
    if (!nombre.trim() || !email.trim()) {
      setError('Todos los campos son obligatorios');

      // Enfocar input nombre
      nombreRef.current.focus();
      return;
    }

    // Si todo está bien
    setError('');
    alert(`Nombre: ${nombre} | Email: ${email}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Input nombre */}
      <InputField
        label="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        inputRef={nombreRef}
      />

      {/* Input email */}
      <InputField
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">Enviar</button>

      {/* Mensaje de error */}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}
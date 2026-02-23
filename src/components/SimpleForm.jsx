import { useState } from "react";

export const SimpleForm = () => {
  const [formState, setFormState] = useState({
    matricula: "",
    nombre: "",
    apellidos: "",
    edad: "",
    universidad: "",
    carrera: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const { matricula, nombre, apellidos, edad, universidad, carrera } =
    formState;

  const onInputChange = ({ target }) => {
    const { name, value } = target;
    setFormState({
      ...formState,
      [name]: value,
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <div className="container">
        <form className="signUp" onSubmit={onSubmit}>
          <h3>Formulario de Registro</h3>

          <input
            type="text"
            placeholder="Matrícula"
            name="matricula"
            value={matricula}
            onChange={onInputChange}
            autoComplete="off"
            required
          />

          <input
            type="text"
            placeholder="Nombre"
            name="nombre"
            value={nombre}
            onChange={onInputChange}
            autoComplete="off"
            required
          />

          <input
            type="text"
            placeholder="Apellidos"
            name="apellidos"
            value={apellidos}
            onChange={onInputChange}
            autoComplete="off"
            required
          />

          <input
            type="number"
            placeholder="Edad"
            name="edad"
            value={edad}
            onChange={onInputChange}
            autoComplete="off"
            required
          />

          <input
            type="text"
            placeholder="Universidad"
            name="universidad"
            value={universidad}
            onChange={onInputChange}
            autoComplete="off"
            required
          />

          <input
            type="text"
            placeholder="Carrera"
            name="carrera"
            value={carrera}
            onChange={onInputChange}
            autoComplete="off"
            required
          />

          <button className="form-btn dx" type="submit">
            Enviar
          </button>
        </form>

        {submitted && (
          <div className="resultado">
            <h3>Datos del Formulario:</h3>
            <p>
              <strong>Matrícula:</strong> {matricula}
            </p>
            <p>
              <strong>Nombre:</strong> {nombre}
            </p>
            <p>
              <strong>Apellidos:</strong> {apellidos}
            </p>
            <p>
              <strong>Edad:</strong> {edad}
            </p>
            <p>
              <strong>Universidad:</strong> {universidad}
            </p>
            <p>
              <strong>Carrera:</strong> {carrera}
            </p>
          </div>
        )}
      </div>
    </>
  );
};

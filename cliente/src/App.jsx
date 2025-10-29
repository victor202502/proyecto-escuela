import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [error, setError] = useState(null);

  // La URL de tu API. Por ahora, es localhost.
  const apiUrl = 'http://localhost:5000/api/usuarios';

  useEffect(() => {
    // Hacemos la petición al backend cuando el componente se monta
    axios.get(apiUrl)
      .then(response => {
        setUsuarios(response.data);
      })
      .catch(error => {
        console.error('¡Hubo un error al obtener los datos!', error);
        setError('No se pudo conectar al servidor. ¿Está encendido?');
      });
  }, []); // El array vacío asegura que esto se ejecute solo una vez

  return (
    <div className="App">
      <header className="App-header">
        <h1>Lista de Usuarios desde el Servidor</h1>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <ul>
          {usuarios.map(usuario => (
            <li key={usuario.id}>
              <strong>Nombre:</strong> {usuario.nombre} - <strong>Email:</strong> {usuario.email}
            </li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;

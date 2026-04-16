import { useState, useEffect } from 'react'
import './App.css'

const url = 'https://jsonplaceholder.typicode.com/users'

function App() {

  const [usuarios, setUsuarios] = useState([])
  const [filtro, setFiltro] = useState('')

  const handleOnSubmit = (e) => {
    e.preventDefault()

    //hace una peticion HTTP a una URL - GET, POST, PUT, PATCH, DELETE
    fetch(url)
    .then((respuesta) => respuesta.json())
    .then((data) => {
      console.log('data->',data)
      setUsuarios(data)
    })
  }

  const usuariosFiltrados = usuarios.filter((item) => item.name.toLowerCase().includes(filtro.toLowerCase()))

  //renderizado normal
  return (
    <>
      <h2>Usuarios del sistema</h2>
      <form onSubmit={handleOnSubmit}>
        <div className="form-columna">
          <label htmlFor="codigo">Buscar:</label>
          <input 
            type='text' 
            id="filtro" 
            name="filtro" 
            onChange={(e) => setFiltro(e.target.value)} />
          
          <button type='submit'>Cargar datos</button>
        </div>
      </form>
      <div>
        {usuariosFiltrados
        ?usuariosFiltrados.map((item) => {
          return <h2>{item.name}</h2>
        })
        :<></>
        }
      </div>
    </>
  )
}

export default App

import { useState } from 'react'
import './CambiarContrasena.css'

function CambiarContrasena() {
  const [contrasenaActual, setContrasenaActual] = useState("")
  const [contrasenaNueva, setContrasenaNueva] = useState("")
  const [confirmar, setConfirmar] = useState("")
  const [mostrarContrasena, setMostrarContrasena] = useState(false)
  const [mostrarConfirmar, setMostrarConfirmar] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    console.log("Contraseña actual:", contrasenaActual)
    console.log("Contraseña nueva:", contrasenaNueva)
    console.log("Confirmación:", confirmar)
  }

  return (
    <div className="card p-4 shadow-sm cambiarContrasena-card">
      <h3 className="mb-3">Cambiar contraseña</h3>
      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label className="form-label">Confirmar contraseña nueva</label>
          <div className="input-group">
            <input
              type={mostrarConfirmar ? "text" : "password"}
              className="form-control"
              value={confirmar}
              onChange={(e) => setConfirmar(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setMostrarConfirmar(!mostrarConfirmar)}
            >
              {mostrarConfirmar ? "🙈" : "👁️"}
            </button>
          </div>
        </div>    

        <div className="mb-3">
          <label className="form-label">Contraseña nueva</label>
          <div className="input-group">
            <input
              type={mostrarContrasena ? "text" : "password"}
              className="form-control"
              value={contrasenaNueva}
              onChange={(e) => setContrasenaNueva(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setMostrarContrasena(!mostrarContrasena)}
            >
              {mostrarContrasena ? "🙈" : "👁️"}
            </button>
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Confirmar contraseña nueva</label>
          <input
            type="password"
            className="form-control"
            value={confirmar}
            onChange={(e) => setConfirmar(e.target.value)}
          />
        </div>

        <button type="submit" className="btn cambiarContrasena-btn">
          Guardar
        </button>
      </form>
    </div>
  )
}

export default CambiarContrasena
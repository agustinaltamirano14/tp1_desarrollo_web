import { useState } from 'react'
import './AltaMascota.css'

function calcularEdad(fechaNacimiento) {
  if (!fechaNacimiento) return ""

  const hoy = new Date()
  const nacimiento = new Date(fechaNacimiento)
  let edad = hoy.getFullYear() - nacimiento.getFullYear()

  const noCumplioAnioAun =
    hoy.getMonth() < nacimiento.getMonth() ||
    (hoy.getMonth() === nacimiento.getMonth() && hoy.getDate() < nacimiento.getDate())

  if (noCumplioAnioAun) {
    edad--
  }

  return edad
}

function AltaMascota() {
  const [nombre, setNombre] = useState("")
  const [fechaNacimiento, setFechaNacimiento] = useState("")
  const [raza, setRaza] = useState("")
  const [telefono, setTelefono] = useState("")
  const [bozal, setBozal] = useState(false)
  const [puedeGolosinas, setPuedeGolosinas] = useState(false)
  const [fotoArchivo, setFotoArchivo] = useState(null)
  const [fotoPreview, setFotoPreview] = useState(null)

  const edad = calcularEdad(fechaNacimiento)

  function handleFotoChange(e) {
    const archivo = e.target.files[0]
    setFotoArchivo(archivo)

    if (archivo) {
      setFotoPreview(URL.createObjectURL(archivo))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    console.log({
      nombre,
      fechaNacimiento,
      edad,
      raza,
      telefono,
      bozal,
      puedeGolosinas,
      fotoArchivo
    })
  }

  return (
    <div className="card p-4 shadow-sm altaMascota-card">
      <h3 className="mb-3">Alta de mascota</h3>
      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            type="text"
            className="form-control"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Fecha de nacimiento</label>
          <input
            type="date"
            className="form-control"
            value={fechaNacimiento}
            onChange={(e) => setFechaNacimiento(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Edad</label>
          <input
            type="text"
            className="form-control"
            value={edad}
            readOnly
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Raza</label>
          <input
            type="text"
            className="form-control"
            value={raza}
            onChange={(e) => setRaza(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Teléfono de contacto</label>
          <input
            type="tel"
            className="form-control"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Foto</label>
          <input
            type="file"
            className="form-control"
            accept="image/*"
            onChange={handleFotoChange}
          />
          {fotoPreview && (
            <img
              src={fotoPreview}
              alt="Vista previa"
              className="altaMascota-preview mt-2"
            />
          )}
        </div>

        <div className="form-check form-switch mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            role="switch"
            id="switchBozal"
            checked={bozal}
            onChange={(e) => setBozal(e.target.checked)}
          />
          <label className="form-check-label" htmlFor="switchBozal">
            Usa bozal
          </label>
        </div>

        <div className="form-check form-switch mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            role="switch"
            id="switchGolosinas"
            checked={puedeGolosinas}
            onChange={(e) => setPuedeGolosinas(e.target.checked)}
          />
          <label className="form-check-label" htmlFor="switchGolosinas">
            Puede consumir golosinas
          </label>
        </div>

        <button type="submit" className="btn btn-success">
          Guardar mascota
        </button>
      </form>
    </div>
  )
}

export default AltaMascota
import React from 'react'

const SobreNosotros = () => {
  return (
    <main className="sobre">
      <h1>Quiénes Somos</h1>
      <p>
        Somos estudiantes apasionados por la informática y la ciberseguridad. Este proyecto tiene como objetivo informar sobre ataques, sistemas operativos y el rol de la inteligencia artificial en la seguridad moderna.
      </p>

      <div className="team">
        <div className="member">
          <h3>Santiago Centurión</h3>
          <p>Desarrollador principal y diseñador de interfaz</p>
        </div>
        <div className="member">
          <h3>Integrante 2</h3>
          <p>Diseño visual y documentación</p>
        </div>
        <div className="member">
          <h3>Integrante 3</h3>
          <p>Integración del asistente Gemini y contenido técnico</p>
        </div>
      </div>
    </main>
  )
}

export default SobreNosotros

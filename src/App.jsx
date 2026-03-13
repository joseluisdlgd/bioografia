import './App.css'

function App() {
  return (
    <>

      <div className="container py-4">

        {/* NAVBAR */}
<header>

<nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow fixed-top">

  <div className="container">

    {/* LOGO */}
    <span className="navbar-brand fw-bold">
      ⚽ Luis Díaz
    </span>

    {/* BOTON MOVIL */}
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#menu"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* MENU */}
    <div className="collapse navbar-collapse" id="menu">

      <ul className="navbar-nav mx-auto">

        <li className="nav-item">
          <a className="nav-link" href="#inicio">🏠 Inicio</a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#biografia">📖 Biografía</a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#logros">🏆 Logros</a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#galeria">📸 Galería</a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#contacto">📩 Contacto</a>
        </li>

      </ul>

    </div>

  </div>

</nav>

</header>

        {/* CONTENIDO */}
        <div className="row">

          {/* COLUMNA TEXTO */}
          <div className="col-md-7">

            {/* INICIO */}
            <section id="inicio" className="mb-5">

              <h1 className="display-4 text-primary">Luis Díaz</h1>

              <p className="lead">
Luis Fernando Díaz Marulanda (Barrancas, 1997), conocido como "El Guajiro", es un destacado extremo izquierdo colombiano reconocido por su velocidad y habilidad. Surgido de orígenes humildes, debutó en el Junior de Barranquilla, brilló en el FC Porto y se consolidó en el Liverpool FC antes de fichar por el Bayern Múnich en 2025              </p>

            </section>


            {/* BIOGRAFIA */}
            <section id="biografia" className="mb-5">

              <h2>Biografía</h2>

              <p>
                Desde pequeño, Díaz se mantuvo conectado a las tradiciones de sus antepasados, cuya población se ha visto reducida con el tiempo debido a la pérdida de tierras. Pasaba los días al aire libre, buscando alivio del calor en los pocos arroyos cercanos.

Siguiendo el ejemplo de su padre, quien organizaba partidos informales en campos improvisados, Luis prefería jugar al fútbol con sus vecinos antes que asistir a clases. Sin embargo, su madre fue determinante al exigirle que completara sus estudios secundarios bajo la amenaza de prohibirle el fútbol. Así, Díaz terminó la escuela y comenzó a entrenarse de forma seria, destacando en el equipo juvenil local gracias a su inteligencia táctica y creatividad en el juego.
              </p>

              <h4 className="mt-4">Línea de tiempo</h4>

              <ul className="timeline">

                <li><strong>1997:</strong> Nace en Barrancas, La Guajira.</li>
                <li><strong>2016:</strong> Debuta con Barranquilla FC.</li>
                <li><strong>2019:</strong> Ficha con el Porto.</li>
                <li><strong>2022:</strong> Llega al Liverpool.</li>
                <li><strong>2025:</strong> Fichado por el Bayer Munich.</li>

              </ul>

            </section>


            {/* LOGROS */}
            <section id="logros" className="mb-5">

              <h2>Logros</h2>

              <ul>

                <li>Campeón de la Primeira Liga con Porto</li>
                <li>Figura de la Selección Colombia</li>
                <li>Participación destacada en Copa América</li>
                <li>Jugador del Liverpool FC</li>

              </ul>

            </section>


            {/* GALERIA */}
            <section id="galeria" className="mb-5">

              <h2>Galería</h2>

              <div className="row">

                <div className="col-md-4">
                  <img
                    src="https://futbolete.com/wp-content/uploads/2022/02/New-Project-2022-02-10T163826.018.jpg"
                    className="img-fluid rounded mb-3"
                    alt="Luis Diaz"
                  />
                </div>

                <div className="col-md-4">
                  <img
                    src="https://estaticos.elcolombiano.com/binrepository/780x566/0c0/780d565/none/11101/TXCS/whatsapp-image-2024-07-06-at-6-02-10-pm_45526257_20240707131012.jpg"
                    className="img-fluid rounded mb-3"
                    alt="Luis Diaz"
                  />
                </div>

                <div className="col-md-4">
                  <img
                    src="https://cloudfront-us-east-1.images.arcpublishing.com/prisaradioco/I7LZTAJN2BK25HE4OIMZGSYZSU.jpg"
                    className="img-fluid rounded mb-3"
                    alt="Luis Diaz"
                  />
                </div>

              </div>

            </section>


            {/* CONTACTO */}
            <section id="contacto" className="mb-5">

              <h2>Contacto</h2>

              <form>

                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Nombre"
                />

                <input
                  type="email"
                  className="form-control mb-3"
                  placeholder="Correo"
                />

                <textarea
                  className="form-control mb-3"
                  placeholder="Mensaje"
                  rows="4"
                ></textarea>

                <button className="btn btn-primary">
                  Enviar
                </button>

              </form>

            </section>

          </div>


          {/* COLUMNA FOTOS */}
          <div className="col-md-5">

            <div className="sticky-fotos">

              <img
                src="https://www.elespectador.com/resizer/v2/53ZJQ7YGO5FNTDAZ4ANWO5FKR4.jpg?auth=622736e1a780b36ab7d4ab53ffb8fd1425d8f2905b42cdc6e7e47d468b0dc2b0&width=920&height=613&smart=true&quality=60"
                className="img-fluid rounded mb-3"
                alt="Luis Diaz"
              />

              <img
                src="https://radionacional-v3.s3.amazonaws.com/s3fs-public/styles/portadas_relaciona_4_3/public/node/article/field_image/IMG_1760.jpg?h=2a1886a8&itok=3IW7aK_z"
                className="img-fluid rounded mb-3"
                alt="Luis Diaz"
              />

              <img
                src="https://www.semana.com/resizer/v2/3FQ4N3KB4ZAQNGIV4HKI6SOAEU.jpg?auth=9dd2c931bc375a3e268b328cc4c13260f772d777f4734c46795ca919e61d65fe&smart=true&quality=75&width=1280&height=720"
                className="img-fluid rounded"
                alt="Luis Diaz"
              />

            </div>

          </div>

        </div>

      </div>

    </>
  )
}

export default App
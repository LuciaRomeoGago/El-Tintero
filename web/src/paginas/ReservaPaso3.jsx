import Trazo from "../componentes/Trazo.jsx";
// Generado desde Figma (r3). Los cambios de diseño se hacen en Figma y se vuelve a generar.
import A from "../componentes/A.jsx";
import Boton from "../componentes/Boton.jsx";
import EnlaceFlecha from "../componentes/EnlaceFlecha.jsx";
import "./ReservaPaso3.css";

export default function ReservaPaso3() {
  return (
    <>
      <section className="r3-renglones" />
      <section className="r3-pasos">
        <A href="/reservar/materia" className="r3-pasos__volver">← Volver</A>
        <div className="r3-pasos__pasos">
          <div className="r3-pasos__paso-1">
            <div className="r3-pasos__numero">
              <p className="r3-pasos__x"><Trazo forma="tilde" className="tilde-texto" /></p>
            </div>
            <p className="r3-pasos__que-necesitas">Qué necesitás</p>
          </div>
          <div className="r3-pasos__rectangle" />
          <div className="r3-pasos__paso-2">
            <div className="r3-pasos__numero-2">
              <p className="r3-pasos__x-2"><Trazo forma="tilde" className="tilde-texto" /></p>
            </div>
            <p className="r3-pasos__materia-y-modalidad">Materia y modalidad</p>
          </div>
          <div className="r3-pasos__rectangle-2" />
          <div className="r3-pasos__paso-3">
            <div className="r3-pasos__numero-3">
              <p className="r3-pasos__n3">3</p>
            </div>
            <p className="r3-pasos__horario">Horario</p>
          </div>
          <div className="r3-pasos__rectangle-3" />
          <div className="r3-pasos__paso-4">
            <div className="r3-pasos__numero-4">
              <p className="r3-pasos__n4">4</p>
            </div>
            <p className="r3-pasos__datos-y-sena">Datos y seña</p>
          </div>
        </div>
        <p className="r3-pasos__reserva-sin-cuenta">Reserva sin cuenta</p>
        <div className="r3-pasos__t">
          <A href="/reservar/materia" className="r3-pasos__volver-2">← Volver</A>
          <p className="r3-pasos__paso-3-de-4-horario">Paso 3 de 4</p>
        </div>
        <div className="r3-pasos__progreso">
          <div className="r3-pasos__rectangle-4" />
          <div className="r3-pasos__rectangle-5" />
          <div className="r3-pasos__rectangle-6" />
          <div className="r3-pasos__rectangle-7" />
        </div>
      </section>
      <section className="r3-cuerpo">
        <div className="r3-cuerpo__principal">
          <div className="r3-cuerpo__encabezado">
            <p className="r3-cuerpo__elegi-un-horario">Elegí un horario</p>
            <p className="r3-cuerpo__matematica-presencial-en-g">Matemática, presencial, en grupo. Se ven solo los horarios con lugar para tu nivel.</p>
          </div>
          <div className="r3-cuerpo__semana">
            <div className="r3-cuerpo__lun">
              <p className="r3-cuerpo__lun-2">Lun</p>
              <p className="r3-cuerpo__n13">13</p>
              <p className="r3-cuerpo__oct">oct</p>
            </div>
            <div className="r3-cuerpo__mar">
              <p className="r3-cuerpo__mar-2">Mar</p>
              <p className="r3-cuerpo__n14">14</p>
              <p className="r3-cuerpo__oct-2">oct</p>
            </div>
            <div className="r3-cuerpo__mie">
              <p className="r3-cuerpo__mie-2">Mié</p>
              <p className="r3-cuerpo__n15">15</p>
              <p className="r3-cuerpo__oct-3">oct</p>
            </div>
            <div className="r3-cuerpo__jue">
              <p className="r3-cuerpo__jue-2">Jue</p>
              <p className="r3-cuerpo__n16">16</p>
              <p className="r3-cuerpo__oct-4">oct</p>
            </div>
            <div className="r3-cuerpo__vie">
              <p className="r3-cuerpo__vie-2">Vie</p>
              <p className="r3-cuerpo__n17">17</p>
              <p className="r3-cuerpo__oct-5">oct</p>
            </div>
            <div className="r3-cuerpo__sab">
              <p className="r3-cuerpo__sab-2">Sáb</p>
              <p className="r3-cuerpo__n18">18</p>
              <p className="r3-cuerpo__sin-clases">sin clases</p>
            </div>
          </div>
          <p className="r3-cuerpo__martes-14-de-octubre">Martes 14 de octubre</p>
          <div className="r3-cuerpo__clases">
            <div className="r3-cuerpo__clase">
              <div className="r3-cuerpo__foto" />
              <div className="r3-cuerpo__info">
                <p className="r3-cuerpo__matematica-2-ano">Matemática, 2.º año</p>
                <div className="r3-cuerpo__meta">
                  <p className="r3-cuerpo__carolina-t">Carolina T.</p>
                  <div className="r3-cuerpo__insignia">
                    <div className="r3-cuerpo__punto" />
                    <p className="r3-cuerpo__presencial">Presencial</p>
                  </div>
                  <div className="r3-cuerpo__insignia-2">
                    <div className="r3-cuerpo__punto-2" />
                    <p className="r3-cuerpo__grupal">Grupal</p>
                  </div>
                </div>
              </div>
              <div className="r3-cuerpo__horarios">
                <div className="r3-cuerpo__horario">
                  <p className="r3-cuerpo__n17-00">16:00</p>
                  <p className="r3-cuerpo__completo">Completo</p>
                </div>
                <div className="r3-cuerpo__horario-2">
                  <p className="r3-cuerpo__n17-00-2">17:00</p>
                  <p className="r3-cuerpo__elegido">Elegido</p>
                </div>
                <div className="r3-cuerpo__horario-3">
                  <p className="r3-cuerpo__n17-00-3">18:00</p>
                  <p className="r3-cuerpo__n3-de-6-libres">5 de 6 libres</p>
                </div>
              </div>
            </div>
            <div className="r3-cuerpo__clase-2">
              <div className="r3-cuerpo__foto-2" />
              <div className="r3-cuerpo__info-2">
                <p className="r3-cuerpo__matematica-1-y-2-ano">Matemática, 1.º y 2.º año</p>
                <div className="r3-cuerpo__meta-2">
                  <p className="r3-cuerpo__carolina-t-2">Carolina T.</p>
                  <div className="r3-cuerpo__insignia-3">
                    <div className="r3-cuerpo__punto-3" />
                    <p className="r3-cuerpo__presencial-2">Presencial</p>
                  </div>
                  <div className="r3-cuerpo__insignia-4">
                    <div className="r3-cuerpo__punto-4" />
                    <p className="r3-cuerpo__grupal-2">Grupal</p>
                  </div>
                </div>
              </div>
              <div className="r3-cuerpo__horarios-2">
                <div className="r3-cuerpo__horario-4">
                  <p className="r3-cuerpo__n17-00-4">19:00</p>
                  <p className="r3-cuerpo__n3-de-6-libres-2">2 de 6 libres</p>
                </div>
              </div>
            </div>
          </div>
          <div className="r3-cuerpo__nota">
            <p className="r3-cuerpo__ningun-horario-te-sirve">¿Ningún horario te sirve?</p>
            <EnlaceFlecha className="r3-cuerpo__enlace-con-flecha" href="/contacto">Pedí uno a secretaría</EnlaceFlecha>
          </div>
          <div className="r3-cuerpo__acciones">
            <Boton tipo="primario" className="r3-cuerpo__boton" href="/reservar/datos">Seguir: tus datos</Boton>
          </div>
        </div>
        <div className="r3-cuerpo__lateral">
          <div className="r3-cuerpo__tu-busqueda">
            <p className="r3-cuerpo__tu-busqueda-2">Tu búsqueda</p>
            <div className="r3-cuerpo__nivel">
              <p className="r3-cuerpo__nivel-2">Nivel</p>
              <p className="r3-cuerpo__secundaria">Secundaria</p>
            </div>
            <div className="r3-cuerpo__materia">
              <p className="r3-cuerpo__materia-2">Materia</p>
              <p className="r3-cuerpo__matematica">Matemática</p>
            </div>
            <div className="r3-cuerpo__modalidad">
              <p className="r3-cuerpo__modalidad-2">Modalidad</p>
              <p className="r3-cuerpo__presencial-en-grupo">Presencial, en grupo</p>
            </div>
            <div className="r3-cuerpo__horario-5">
              <p className="r3-cuerpo__horario-6">Horario</p>
              <p className="r3-cuerpo__mar-14-oct-17-00">Mar 14 oct, 17:00</p>
            </div>
            <div className="r3-cuerpo__docente">
              <p className="r3-cuerpo__docente-2">Docente</p>
              <p className="r3-cuerpo__carolina-t-3">Carolina T.</p>
            </div>
            <div className="r3-cuerpo__precio">
              <p className="r3-cuerpo__precio-2">Precio</p>
              <p className="r3-cuerpo__n40-000-60-min">$ 40.000, 60 min</p>
            </div>
            <p className="r3-cuerpo__quedan-4-lugares">quedan 3 lugares</p>
          </div>
        </div>
        <p className="r3-cuerpo__elegi-un-horario-2">Elegí un horario</p>
        <p className="r3-cuerpo__matematica-presencial-en-g-2">Matemática, presencial, en grupo.</p>
        <div className="r3-cuerpo__semana-2">
          <div className="r3-cuerpo__lun-3">
            <p className="r3-cuerpo__lun-4">Lun</p>
            <p className="r3-cuerpo__n13-2">13</p>
          </div>
          <div className="r3-cuerpo__mar-3">
            <p className="r3-cuerpo__mar-4">Mar</p>
            <p className="r3-cuerpo__n14-2">14</p>
          </div>
          <div className="r3-cuerpo__mie-3">
            <p className="r3-cuerpo__mie-4">Mié</p>
            <p className="r3-cuerpo__n15-2">15</p>
          </div>
          <div className="r3-cuerpo__jue-3">
            <p className="r3-cuerpo__jue-4">Jue</p>
            <p className="r3-cuerpo__n16-2">16</p>
          </div>
          <div className="r3-cuerpo__vie-3">
            <p className="r3-cuerpo__vie-4">Vie</p>
            <p className="r3-cuerpo__n17-2">17</p>
          </div>
        </div>
        <p className="r3-cuerpo__martes-14-de-octubre-2">Martes 14 de octubre</p>
        <div className="r3-cuerpo__clase-3">
          <div className="r3-cuerpo__arriba">
            <div className="r3-cuerpo__foto-3" />
            <div className="r3-cuerpo__info-3">
              <p className="r3-cuerpo__matematica-2-ano-2">Matemática, 2.º año</p>
              <p className="r3-cuerpo__carolina-t-presencial-gru">Carolina T., presencial, grupo</p>
            </div>
          </div>
          <div className="r3-cuerpo__horarios-3">
            <div className="r3-cuerpo__horario-7">
              <p className="r3-cuerpo__n17-00-5">16:00</p>
              <p className="r3-cuerpo__completo-2">Completo</p>
            </div>
            <div className="r3-cuerpo__horario-8">
              <p className="r3-cuerpo__n17-00-6">17:00</p>
              <p className="r3-cuerpo__elegido-2">Elegido</p>
            </div>
            <div className="r3-cuerpo__horario-9">
              <p className="r3-cuerpo__n17-00-7">18:00</p>
              <p className="r3-cuerpo__n3-de-6-libres-3">5 de 6 libres</p>
            </div>
          </div>
        </div>
        <div className="r3-cuerpo__clase-4">
          <div className="r3-cuerpo__arriba-2">
            <div className="r3-cuerpo__foto-4" />
            <div className="r3-cuerpo__info-4">
              <p className="r3-cuerpo__matematica-1-y-2-ano-2">Matemática, 1.º y 2.º año</p>
              <p className="r3-cuerpo__carolina-t-presencial-gru-2">Carolina T., presencial, grupo</p>
            </div>
          </div>
          <div className="r3-cuerpo__horarios-4">
            <div className="r3-cuerpo__horario-10">
              <p className="r3-cuerpo__n17-00-8">19:00</p>
              <p className="r3-cuerpo__n3-de-6-libres-4">2 de 6 libres</p>
            </div>
            <div className="r3-cuerpo__frame" />
            <div className="r3-cuerpo__frame-2" />
          </div>
        </div>
        <EnlaceFlecha className="r3-cuerpo__enlace-con-flecha-2" href="/contacto">Pedí otro horario a secretaría</EnlaceFlecha>
      </section>
      <section className="r3-barra-inferior">
        <div className="r3-barra-inferior__info">
          <p className="r3-barra-inferior__mar-14-oct-17-00">Mar 14 oct, 17:00</p>
          <p className="r3-barra-inferior__n3-de-4">3 de 4</p>
        </div>
        <Boton tipo="primario" className="r3-barra-inferior__siguiente" href="/reservar/datos">Seguir: tus datos</Boton>
      </section>
    </>
  );
}

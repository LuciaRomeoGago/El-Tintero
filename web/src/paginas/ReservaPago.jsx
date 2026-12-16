import Trazo from "../componentes/Trazo.jsx";
// Generado desde Figma (r5). Los cambios de diseño se hacen en Figma y se vuelve a generar.
import A from "../componentes/A.jsx";
import Boton from "../componentes/Boton.jsx";
import "./ReservaPago.css";
import Icono from "../componentes/Icono.jsx";

export default function ReservaPago() {
  return (
    <>
      <section className="r5-renglones" />
      <section className="r5-pasos">
        <A href="/reservar/datos" className="r5-pasos__volver">← Volver</A>
        <div className="r5-pasos__pasos">
          <div className="r5-pasos__paso-1">
            <div className="r5-pasos__numero">
              <p className="r5-pasos__x"><Trazo forma="tilde" className="tilde-texto" /></p>
            </div>
            <p className="r5-pasos__que-necesitas">Qué necesitás</p>
          </div>
          <div className="r5-pasos__rectangle" />
          <div className="r5-pasos__paso-2">
            <div className="r5-pasos__numero-2">
              <p className="r5-pasos__x-2"><Trazo forma="tilde" className="tilde-texto" /></p>
            </div>
            <p className="r5-pasos__materia-y-modalidad">Materia y modalidad</p>
          </div>
          <div className="r5-pasos__rectangle-2" />
          <div className="r5-pasos__paso-3">
            <div className="r5-pasos__numero-3">
              <p className="r5-pasos__x-3"><Trazo forma="tilde" className="tilde-texto" /></p>
            </div>
            <p className="r5-pasos__horario">Horario</p>
          </div>
          <div className="r5-pasos__rectangle-3" />
          <div className="r5-pasos__paso-4">
            <div className="r5-pasos__numero-4">
              <p className="r5-pasos__n4">4</p>
            </div>
            <p className="r5-pasos__datos-y-sena">Datos y seña</p>
          </div>
        </div>
        <p className="r5-pasos__reserva-sin-cuenta">Reserva sin cuenta</p>
        <div className="r5-pasos__t">
          <A href="/reservar/datos" className="r5-pasos__volver-2">← Volver</A>
          <p className="r5-pasos__paso-4-de-4-datos-y-sena">Paso 4 de 4</p>
        </div>
        <div className="r5-pasos__progreso">
          <div className="r5-pasos__rectangle-4" />
          <div className="r5-pasos__rectangle-5" />
          <div className="r5-pasos__rectangle-6" />
          <div className="r5-pasos__rectangle-7" />
        </div>
      </section>
      <section className="r5-cuerpo">
        <div className="r5-cuerpo__principal">
          <div className="r5-cuerpo__encabezado">
            <p className="r5-cuerpo__tus-datos-y-la-sena">Tus datos y la seña</p>
            <p className="r5-cuerpo__no-hace-falta-crear-una-cuenta">No hace falta crear una cuenta. Con estos datos te confirmamos la clase por WhatsApp.</p>
          </div>
          <div className="r5-cuerpo__para-quien-es-la-clase">
            <div className="r5-cuerpo__t">
              <p className="r5-cuerpo__para-quien-es-la-clase-2">¿Para quién es la clase?</p>
            </div>
            <div className="r5-cuerpo__opciones">
              <div className="r5-cuerpo__opcion">
                <div className="r5-cuerpo__marca" />
                <div className="r5-cuerpo__textos">
                  <p className="r5-cuerpo__secundaria">Para mí</p>
                  <p className="r5-cuerpo__n1-a-6-ano">Soy quien va a la clase</p>
                </div>
              </div>
              <div className="r5-cuerpo__opcion-2">
                <div className="r5-cuerpo__marca-2">
                  <p className="r5-cuerpo__x"><Trazo forma="tilde" className="tilde-texto" /></p>
                </div>
                <div className="r5-cuerpo__textos-2">
                  <p className="r5-cuerpo__secundaria-2">Para otra persona</p>
                  <p className="r5-cuerpo__n1-a-6-ano-2">Un hijo, una hija, un familiar</p>
                </div>
              </div>
            </div>
          </div>
          <div className="r5-cuerpo__quien-reserva">
            <div className="r5-cuerpo__t-2">
              <p className="r5-cuerpo__quien-reserva-2">Quién reserva</p>
            </div>
            <div className="r5-cuerpo__campos">
              <div className="r5-cuerpo__campo">
                <p className="r5-cuerpo__nombre-del-estudiante">Tu nombre</p>
                <div className="r5-cuerpo__caja">
                  <p className="r5-cuerpo__valor">Ana López</p>
                </div>
              </div>
              <div className="r5-cuerpo__campo-2">
                <p className="r5-cuerpo__nombre-del-estudiante-2">Tu WhatsApp</p>
                <div className="r5-cuerpo__caja-2">
                  <p className="r5-cuerpo__valor-2">249 412 3456</p>
                </div>
              </div>
            </div>
          </div>
          <div className="r5-cuerpo__quien-va-a-la-clase">
            <div className="r5-cuerpo__t-3">
              <p className="r5-cuerpo__quien-va-a-la-clase-2">Quién va a la clase</p>
            </div>
            <div className="r5-cuerpo__campos-2">
              <div className="r5-cuerpo__campo-3">
                <p className="r5-cuerpo__nombre-del-estudiante-3">Nombre del estudiante</p>
                <div className="r5-cuerpo__caja-3">
                  <p className="r5-cuerpo__valor-3">Juli López</p>
                </div>
              </div>
              <div className="r5-cuerpo__campo-4">
                <p className="r5-cuerpo__nombre-del-estudiante-4">Curso</p>
                <div className="r5-cuerpo__caja-4">
                  <p className="r5-cuerpo__valor-4">2.º año</p>
                </div>
              </div>
            </div>
          </div>
          <div className="r5-cuerpo__campo-5">
            <p className="r5-cuerpo__nombre-del-estudiante-5">¿Algo que el docente tenga que saber? (opcional)</p>
            <div className="r5-cuerpo__caja-5">
              <p className="r5-cuerpo__valor-5">Tiene prueba de fracciones el jueves.</p>
            </div>
          </div>
          <div className="r5-cuerpo__acepto">
            <div className="r5-cuerpo__casilla">
              <p className="r5-cuerpo__x-2"><Trazo forma="tilde" className="tilde-texto" /></p>
            </div>
            <p className="r5-cuerpo__lei-como-funciona-la-sena-el">Leí cómo funciona la seña: el 50% se paga ahora y el resto en el instituto el día de la clase.</p>
          </div>
        </div>
        <div className="r5-cuerpo__lateral">
          <div className="r5-cuerpo__resumen-de-la-reserva">
            <div className="r5-cuerpo__arriba">
              <p className="r5-cuerpo__tu-reserva">Tu reserva</p>
            </div>
            <div className="r5-cuerpo__clase">
              <p className="r5-cuerpo__matematica-2-ano">Matemática, 2.º año</p>
              <ul className="datos-reserva"><li><Icono nombre="calendario" />Martes 14 de octubre, 17:00</li><li><Icono nombre="presencial" />Presencial, Chacabuco 1180</li><li><Icono nombre="docente" />Carolina T.</li></ul>
            </div>
            <div className="r5-cuerpo__rectangle" />
            <div className="r5-cuerpo__montos">
              <div className="r5-cuerpo__precio-de-la-clase">
                <p className="r5-cuerpo__precio-de-la-clase-2">Precio de la clase</p>
                <p className="r5-cuerpo__n8-000">$ 40.000</p>
              </div>
              <div className="r5-cuerpo__sena-online-50">
                <p className="r5-cuerpo__sena-online-50-2">Seña online (50%)</p>
                <p className="r5-cuerpo__n4-000">$ 20.000</p>
              </div>
              <div className="r5-cuerpo__saldo-en-el-instituto">
                <p className="r5-cuerpo__saldo-en-el-instituto-2">Saldo en el instituto</p>
                <p className="r5-cuerpo__n4-000-2">$ 20.000</p>
              </div>
            </div>
            <Boton tipo="resaltador" className="r5-cuerpo__boton" href="/reservar/confirmada">Pagar seña de $ 20.000</Boton>
            <p className="r5-cuerpo__te-guardamos-el-lugar-15-minut">Te guardamos el lugar 20 minutos mientras pagás.</p>
          </div>
          <div className="r5-cuerpo__aviso-cancelacion">
            <div className="r5-cuerpo__icono">
              <p className="r5-cuerpo__i">i</p>
            </div>
            <div className="r5-cuerpo__textos-3">
              <p className="r5-cuerpo__la-modalidad-presencial-empiez">Si cancelás hasta el domingo 12 a las 17:00, te devolvemos la seña.</p>
              <p className="r5-cuerpo__mientras-tanto-todas-las-clas">Después, los $ 20.000 de la seña quedan para el instituto. Te lo recordamos en el WhatsApp de confirmación.</p>
            </div>
          </div>
          <div className="r5-cuerpo__tiempo">
            <div className="r5-cuerpo__ellipse" />
            <p className="r5-cuerpo__lugar-guardado-por-19-42-minut">Lugar guardado por 19:42 minutos</p>
          </div>
        </div>
        <p className="r5-cuerpo__tus-datos-y-la-sena-2">Tus datos y la seña</p>
        <p className="r5-cuerpo__sin-crear-cuenta-te-confirmam">Sin crear cuenta. Te confirmamos por WhatsApp.</p>
        <div className="r5-cuerpo__para-quien-es-la-clase-3">
          <p className="r5-cuerpo__para-quien-es-la-clase-4">¿Para quién es la clase?</p>
          <div className="r5-cuerpo__opcion-3">
            <div className="r5-cuerpo__marca-3" />
            <div className="r5-cuerpo__textos-4">
              <p className="r5-cuerpo__secundaria-3">Para mí</p>
              <p className="r5-cuerpo__n1-a-6-ano-3">Soy quien va a la clase</p>
            </div>
          </div>
          <div className="r5-cuerpo__opcion-4">
            <div className="r5-cuerpo__marca-4">
              <p className="r5-cuerpo__x-3"><Trazo forma="tilde" className="tilde-texto" /></p>
            </div>
            <div className="r5-cuerpo__textos-5">
              <p className="r5-cuerpo__secundaria-4">Para otra persona</p>
              <p className="r5-cuerpo__n1-a-6-ano-4">Un hijo, una hija, un familiar</p>
            </div>
          </div>
        </div>
        <div className="r5-cuerpo__campo-6">
          <p className="r5-cuerpo__nombre-del-estudiante-6">Tu nombre</p>
          <div className="r5-cuerpo__caja-6">
            <p className="r5-cuerpo__valor-6">Ana López</p>
          </div>
        </div>
        <div className="r5-cuerpo__campo-7">
          <p className="r5-cuerpo__nombre-del-estudiante-7">Tu WhatsApp</p>
          <div className="r5-cuerpo__caja-7">
            <p className="r5-cuerpo__valor-7">249 412 3456</p>
          </div>
        </div>
        <div className="r5-cuerpo__campo-8">
          <p className="r5-cuerpo__nombre-del-estudiante-8">Nombre del estudiante</p>
          <div className="r5-cuerpo__caja-8">
            <p className="r5-cuerpo__valor-8">Juli López</p>
          </div>
        </div>
        <div className="r5-cuerpo__campo-9">
          <p className="r5-cuerpo__nombre-del-estudiante-9">Curso</p>
          <div className="r5-cuerpo__caja-9">
            <p className="r5-cuerpo__valor-9">2.º año</p>
          </div>
        </div>
        <div className="r5-cuerpo__resumen-de-la-reserva-2">
          <div className="r5-cuerpo__arriba-2">
            <p className="r5-cuerpo__tu-reserva-2">Tu reserva</p>
          </div>
          <div className="r5-cuerpo__clase-2">
            <p className="r5-cuerpo__matematica-2-ano-2">Matemática, 2.º año</p>
            <ul className="datos-reserva"><li><Icono nombre="calendario" />Martes 14 de octubre, 17:00</li><li><Icono nombre="presencial" />Presencial, Chacabuco 1180</li><li><Icono nombre="docente" />Carolina T.</li></ul>
          </div>
          <div className="r5-cuerpo__rectangle-2" />
          <div className="r5-cuerpo__montos-2">
            <div className="r5-cuerpo__precio-de-la-clase-3">
              <p className="r5-cuerpo__precio-de-la-clase-4">Precio de la clase</p>
              <p className="r5-cuerpo__n8-000-2">$ 40.000</p>
            </div>
            <div className="r5-cuerpo__sena-online-50-3">
              <p className="r5-cuerpo__sena-online-50-4">Seña online (50%)</p>
              <p className="r5-cuerpo__n4-000-3">$ 20.000</p>
            </div>
            <div className="r5-cuerpo__saldo-en-el-instituto-3">
              <p className="r5-cuerpo__saldo-en-el-instituto-4">Saldo en el instituto</p>
              <p className="r5-cuerpo__n4-000-4">$ 20.000</p>
            </div>
          </div>
        </div>
        <div className="r5-cuerpo__aviso-cancelacion-2">
          <div className="r5-cuerpo__icono-2">
            <p className="r5-cuerpo__i-2">i</p>
          </div>
          <div className="r5-cuerpo__textos-6">
            <p className="r5-cuerpo__la-modalidad-presencial-empiez-2">Si cancelás hasta el domingo 12 a las 17:00, te devolvemos la seña.</p>
            <p className="r5-cuerpo__mientras-tanto-todas-las-clas-2">Después, los $ 20.000 de la seña quedan para el instituto. Te lo recordamos en el WhatsApp de confirmación.</p>
          </div>
        </div>
        <div className="r5-cuerpo__acepto-2">
          <div className="r5-cuerpo__casilla-2">
            <p className="r5-cuerpo__x-4"><Trazo forma="tilde" className="tilde-texto" /></p>
          </div>
          <p className="r5-cuerpo__el-50-se-paga-ahora-y-el-rest">El 50% se paga ahora y el resto en el instituto.</p>
        </div>
      </section>
      <section className="r5-velo" />
      <section className="r5-pago">
        <div className="r5-pago__arriba">
          <p className="r5-pago__pago-con-mercado-pago">Pago con Mercado Pago</p>
          <A href="/reservar/datos" className="r5-pago__x">✕</A>
        </div>
        <div className="r5-pago__tirador">
          <div className="r5-pago__rectangle" />
        </div>
        <p className="r5-pago__pago-con-mercado-pago-2">Pago con Mercado Pago</p>
        <div className="r5-pago__demo">
          <p className="r5-pago__i">i</p>
          <p className="r5-pago__es-una-demo-de-portfolio-no-s">Es una demo de portfolio: no se cobra nada y no se piden datos de tarjeta.</p>
          <p className="r5-pago__demo-de-portfolio-no-se-cobra">Demo de portfolio: no se cobra nada ni se piden datos de tarjeta.</p>
        </div>
        <p className="r5-pago__sena-matematica-2-ano">Seña, Matemática 2.º año</p>
        <p className="r5-pago__mar-14-oct-17-00-carolina">MAR 14 OCT, 17:00, CAROLINA T.</p>
        <div className="r5-pago__cuenta-regresiva">
          <div className="r5-pago__icono">
            <p className="r5-pago__x-2">!</p>
          </div>
          <div className="r5-pago__textos">
            <p className="r5-pago__el-pago-esta-en-revision">Tu lugar está guardado hasta las 15:42.</p>
            <p className="r5-pago__guardamos-tu-lugar-hasta-que-s">Quedan <span className="r5-pago__guardamos-tu-lugar-hasta-que-s-s1">19:58</span>. Si no terminás el pago, el lugar se libera para otra persona.</p>
          </div>
        </div>
        <div className="r5-pago__monto">
          <p className="r5-pago__total-a-pagar-ahora">Total a pagar ahora</p>
          <p className="r5-pago__total-ahora">Total ahora</p>
          <p className="r5-pago__n20-000">$ 20.000</p>
        </div>
        <p className="r5-pago__simula-como-responde-el-pago">Simulá cómo responde el pago:</p>
        <div className="r5-pago__botones">
          <Boton tipo="primario" className="r5-pago__pago-aprobado" href="/reservar/confirmada">Pago aprobado</Boton>
          <Boton tipo="secundario" className="r5-pago__pago-pendiente" href="/reservar/pendiente">Pago pendiente</Boton>
          <Boton tipo="secundario" className="r5-pago__pago-rechazado" href="/reservar/rechazada">Pago rechazado</Boton>
        </div>
        <Boton tipo="primario" className="r5-pago__pago-aprobado-2" href="/reservar/confirmada">Pago aprobado</Boton>
        <Boton tipo="secundario" className="r5-pago__pago-pendiente-2" href="/reservar/pendiente">Pago pendiente</Boton>
        <Boton tipo="secundario" className="r5-pago__pago-rechazado-2" href="/reservar/rechazada">Pago rechazado</Boton>
      </section>
      <section className="r5-barra-inferior">
        <div className="r5-barra-inferior__info">
          <p className="r5-barra-inferior__lugar-guardado">Lugar guardado</p>
          <p className="r5-barra-inferior__n19-42-min">19:42 min</p>
        </div>
        <Boton tipo="resaltador" className="r5-barra-inferior__siguiente" href="/reservar/confirmada">Pagar seña de $ 20.000</Boton>
      </section>
    </>
  );
}

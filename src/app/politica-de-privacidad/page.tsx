import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Política de privacidad",
  description:
    "Cómo Granalto Costa Rica trata sus datos personales: qué recopilamos, para qué, con quién los compartimos, cookies y cómo ejercer sus derechos según la Ley 8968.",
  path: "/politica-de-privacidad",
});

const UPDATED = "23 de noviembre de 2026";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 font-serif text-2xl text-ink">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

/**
 * Política de privacidad conforme a la Ley N.º 8968 de Costa Rica, redactada
 * según el funcionamiento real del sitio (formularios, cuentas, tienda,
 * pagos, proveedores y cookies). Se recomienda su revisión
 * periódica por el asesor legal de Granalto.
 */
export default function PrivacyPage() {
  const { email, phone, whatsapp } = siteConfig.contact;
  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pt-36">
      <Breadcrumbs items={[{ name: "Política de privacidad", path: "/politica-de-privacidad" }]} />
      <h1 className="mt-8 text-4xl leading-tight md:text-5xl">Política de privacidad</h1>
      <p className="mt-4 text-sm text-mineral">Última actualización: {UPDATED}.</p>

      <div className="mt-10 space-y-10 text-base leading-relaxed text-charcoal/85">
        <p>
          En {siteConfig.legalName} respetamos su privacidad. Esta política explica qué datos
          personales recopilamos a través de este sitio web, para qué los usamos, con quién los
          compartimos y cómo puede ejercer sus derechos, de conformidad con la Ley N.º 8968 de
          Protección de la Persona frente al Tratamiento de sus Datos Personales y su reglamento.
        </p>

        <Section title="1. Responsable del tratamiento">
          <p>
            El responsable de sus datos personales es {siteConfig.legalName} (&quot;Granalto&quot;).
            Para cualquier consulta sobre esta política puede escribirnos a{" "}
            <a href={`mailto:${email}`} className="underline underline-offset-4">{email}</a>, llamar
            al {phone} o escribir por WhatsApp al {whatsapp}. También puede visitarnos en
            cualquiera de nuestros <Link href="/ubicaciones" className="underline underline-offset-4">showrooms</Link>.
          </p>
        </Section>

        <Section title="2. Datos que recopilamos">
          <p>Recopilamos únicamente los datos que usted nos proporciona o que se generan al usar el sitio:</p>
          <List
            items={[
              <><strong className="text-ink">Formularios de contacto y asesoría:</strong> nombre, correo electrónico, teléfono, tipo de cliente, tipo de proyecto, provincia y mensaje.</>,
              <><strong className="text-ink">Solicitudes de cotización:</strong> datos de contacto y la información de su proyecto (por ejemplo, medidas, forma, material, acabados y extras).</>,
              <><strong className="text-ink">Cuenta de cliente:</strong> nombre, correo electrónico y contraseña. La autenticación la gestiona Supabase, que no guarda la contraseña en texto legible.</>,
              <><strong className="text-ink">Compras en la tienda en línea (cuando la compra en línea esté habilitada):</strong> nombre, correo, teléfono, dirección de entrega, notas del pedido, productos, montos e historial de pedidos.</>,
              <><strong className="text-ink">Pagos con tarjeta (cuando la compra en línea esté habilitada):</strong> los datos de la tarjeta se ingresan en un formulario de este sitio y se envían por conexión HTTPS a nuestro servidor, que los transmite a la pasarela GreenPay para autorizar el cobro. La verificación 3D Secure utiliza tecnología de Evervault. En el pedido se guardan la referencia del pago, la marca de la tarjeta y sus últimos cuatro dígitos; no se guardan el número completo ni el código de seguridad.</>,
              <><strong className="text-ink">Comunicaciones:</strong> la información que usted comparta al escribirnos por correo, teléfono o WhatsApp.</>,
              <><strong className="text-ink">Datos de navegación:</strong> si usted acepta las cookies, información sobre cómo usa el sitio (páginas visitadas, tipo de dispositivo y navegador, ubicación aproximada y fuente de la visita). Si no las acepta, Google recibe señales limitadas sin cookies, como se explica en la sección 10.</>,
            ]}
          />
          <p>
            Los campos obligatorios de cada formulario se indican en el propio formulario. Si no los
            completa, no podremos atender su solicitud o procesar su pedido.
          </p>
        </Section>

        <Section title="3. Para qué usamos sus datos">
          <List
            items={[
              "Responder sus consultas y brindarle asesoría sobre materiales y proyectos.",
              "Preparar cotizaciones, coordinar visitas de medición, fabricación, entrega e instalación.",
              "Crear y administrar su cuenta de cliente.",
              "Procesar sus pedidos y pagos, cuando la compra en línea esté habilitada.",
              "Cumplir obligaciones legales, contables y tributarias, como la facturación.",
              "Medir el uso del sitio y el resultado de nuestra publicidad en Google, según su elección de cookies.",
              "Enviarle información sobre productos, novedades y promociones, solo si usted lo autoriza. Puede retirar esta autorización en cualquier momento.",
            ]}
          />
          <p>No vendemos ni alquilamos sus datos personales a terceros.</p>
        </Section>

        <Section title="4. Consentimiento">
          <p>
            Al enviar un formulario, crear una cuenta, realizar una compra o aceptar las
            cookies, usted otorga su consentimiento expreso e informado para el tratamiento de sus
            datos con las finalidades descritas en esta política. Puede revocar su consentimiento en
            cualquier momento, sin efectos retroactivos, escribiendo a {email}.
          </p>
        </Section>

        <Section title="5. Con quién compartimos sus datos">
          <p>
            Para operar el sitio y prestar nuestros servicios, compartimos datos con
            los siguientes proveedores, según el servicio que usted utilice:
          </p>
          <List
            items={[
              <><strong className="text-ink">Vercel:</strong> alojamiento del sitio web.</>,
              <><strong className="text-ink">Supabase:</strong> base de datos y autenticación de cuentas.</>,
              <><strong className="text-ink">Resend:</strong> envío de los correos que generan los formularios del sitio.</>,
              <><strong className="text-ink">GreenPay y Evervault:</strong> procesamiento y verificación 3D Secure de pagos con tarjeta, cuando la compra en línea esté habilitada.</>,
              <><strong className="text-ink">Google (Tag Manager, Analytics y Google Ads):</strong> medición del uso del sitio y de los resultados de nuestra publicidad, según su elección de cookies.</>,
              <><strong className="text-ink">WhatsApp (Meta):</strong> cuando usted decide escribirnos por ese medio.</>,
              <><strong className="text-ink">Personal y colaboradores de Granalto</strong> que participan en la medición, fabricación, entrega e instalación de su proyecto.</>,
            ]}
          />
          <p>
            También podremos entregar datos a autoridades competentes cuando una ley u orden
            judicial lo exija.
          </p>
        </Section>

        <Section title="6. Transferencia internacional de datos">
          <p>
            Algunos de los proveedores mencionados almacenan o procesan datos en servidores ubicados
            fuera de Costa Rica, incluidos los Estados Unidos. Esa transferencia se realiza
            únicamente para las finalidades descritas en esta política.
          </p>
        </Section>

        <Section title="7. Conservación de los datos">
          <p>
            Conservamos sus datos mientras sean necesarios para la finalidad con que fueron
            recopilados: atender su consulta, mantener su cuenta activa o gestionar su pedido y su
            garantía. Los datos vinculados a compras y facturación se conservan durante los plazos
            que exige la legislación tributaria y comercial. Puede solicitar su
            supresión como se indica en la sección 9.
          </p>
        </Section>

        <Section title="8. Seguridad">
          <p>
            El sitio funciona sobre conexión cifrada (HTTPS) y el acceso a las cuentas requiere usuario
            y contraseña. Ningún sistema es completamente infalible; si cree que sus datos pudieron
            verse afectados, escríbanos a {email}.
          </p>
        </Section>

        <Section title="9. Sus derechos">
          <p>De acuerdo con la Ley N.º 8968, usted tiene derecho a:</p>
          <List
            items={[
              "Acceder a sus datos personales y saber cómo los tratamos.",
              "Rectificar datos inexactos o incompletos.",
              "Solicitar la supresión de sus datos cuando ya no sean necesarios o retire su consentimiento.",
              "Revocar su consentimiento y oponerse a recibir comunicaciones comerciales.",
            ]}
          />
          <p>
            Para ejercerlos, escriba a{" "}
            <a href={`mailto:${email}`} className="underline underline-offset-4">{email}</a> con el
            asunto &quot;Datos personales&quot;, indicando su nombre, el derecho que desea ejercer y
            un medio de contacto. Podremos solicitarle información para verificar su identidad.
            Atenderemos su solicitud en los plazos que establecen la ley y su reglamento.
          </p>
          <p>
            Si considera que sus derechos no fueron atendidos, puede acudir a la Agencia de
            Protección de Datos de los Habitantes (PRODHAB).
          </p>
        </Section>

        <Section title="10. Cookies y almacenamiento en su navegador">
          <p>Usamos estas tecnologías:</p>
          <List
            items={[
              <><strong className="text-ink">Esenciales (siempre activas):</strong> guardan en su navegador su elección sobre cookies y, cuando usa esas funciones, el contenido de su carrito, el avance de su cotización y la sesión de su cuenta.</>,
              <><strong className="text-ink">Analítica y publicidad de Google:</strong> Google Tag Manager carga las etiquetas de Google Analytics y Google Ads. Si usted acepta, pueden guardar cookies (como _ga) e identificadores para medir el uso del sitio y los resultados de nuestra publicidad.</>,
              <><strong className="text-ink">Si usted rechaza o no elige:</strong> las etiquetas se cargan con el consentimiento denegado (modo de consentimiento de Google). No guardan cookies de analítica ni de publicidad, pero envían a Google señales limitadas, como la página visitada y datos técnicos de la conexión, que se usan para estimar resultados.</>,
            ]}
          />
          <p>
            Puede aceptar o rechazar las cookies desde el aviso que aparece al entrar al sitio. Para
            cambiar su decisión, borre los datos de este sitio en su navegador y el aviso volverá a
            mostrarse. También puede bloquear las cookies y las etiquetas desde la configuración o las
            extensiones de su navegador.
          </p>
        </Section>

        <Section title="11. Menores de edad">
          <p>
            Este sitio no está dirigido a menores de edad y no recopilamos intencionalmente sus datos.
            Si usted es padre, madre o tutor y cree que un menor nos proporcionó datos, escríbanos para
            eliminarlos.
          </p>
        </Section>

        <Section title="12. Enlaces a otros sitios">
          <p>
            Este sitio contiene enlaces a sitios de terceros, como redes sociales, WhatsApp y páginas
            de las marcas que distribuimos. Esos sitios tienen sus propias políticas de privacidad,
            de las que Granalto no es responsable.
          </p>
        </Section>

        <Section title="13. Cambios a esta política">
          <p>
            Podemos actualizar esta política para reflejar cambios en nuestros servicios o en la
            normativa. La versión vigente estará siempre publicada en esta página con su fecha de
            actualización. Consulte también nuestros{" "}
            <Link href="/terminos-y-condiciones" className="underline underline-offset-4">términos y condiciones</Link>.
          </p>
        </Section>
      </div>
    </div>
  );
}

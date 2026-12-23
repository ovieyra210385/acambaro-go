import { pending, site } from "./site";

const wa = `WhatsApp ${site.phoneDisplay}`;
const responsible = pending.legalName
  ? `Acámbaro Go, operado por ${pending.legalName}`
  : "Acámbaro Go (el nombre o razón social del responsable se publicará antes del lanzamiento)";
const address =
  pending.legalAddress ?? "Acámbaro, Guanajuato, México (domicilio completo por publicar)";
const privacyChannel = pending.privacyEmail ? `el correo ${pending.privacyEmail} o ${wa}` : wa;

export const legalContent: Record<
  string,
  { title: string; intro: string; sections: [string, string][] }
> = {
  "aviso-de-privacidad": {
    title: "Aviso de privacidad",
    intro:
      "Cómo tratamos tus datos personales, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares publicada el 20 de marzo de 2025.",
    sections: [
      [
        "Responsable de tus datos",
        `${responsible}, con domicilio en ${address}, es responsable del tratamiento de tus datos personales. Contacto de privacidad: ${privacyChannel}.`,
      ],
      [
        "Datos que recabamos",
        "Recabamos nombre, teléfono o WhatsApp, correo cuando lo proporcionas, dirección de entrega, datos del negocio y datos de registro de repartidores y conductores. Para la operación prevista también podremos tratar ubicación, datos del vehículo e identificación necesarios para la verificación. No envíes información sensible en el formulario de contacto.",
      ],
      [
        "Para qué los usamos",
        `Las finalidades primarias son procesar pedidos y mandados, coordinar entregas, afiliar locales, registrar repartidores y conductores interesados, atender mensajes, facturación y reclamos. Las promociones son una finalidad secundaria: puedes negarte o revocar tu autorización por ${privacyChannel}, sin que esto impida la atención de tu solicitud. Los formularios actuales no te inscriben a promociones.`,
      ],
      [
        "Tu ubicación y tu control",
        "En la app prevista se solicitará permiso para mostrar locales cercanos, calcular envío por zona y distancia, asignar repartidor, precisar la entrega y dar seguimiento en tiempo real. Si lo niegas, podrás ingresar tu dirección manualmente. El sitio informativo actual no solicita ni rastrea tu ubicación. La ubicación del repartidor solo se compartirá con el cliente durante un pedido activo; fuera de servicio no se rastreará. Puedes desactivar el permiso en tu teléfono y ejercer derechos ARCO sobre estos datos.",
      ],
      [
        "Con quién se comparte",
        `Solo se comparten los datos necesarios con el local, repartidor o conductor que atienda tu pedido o viaje, y con los proveedores que permiten operar el servicio. La ubicación no se vende ni se comparte para publicidad. Podrán existir transferencias requeridas por autoridades o permitidas sin consentimiento por la ley. Las solicitudes del sitio se guardan en Lovable Cloud y generan una notificación al responsable para atenderlas. Si escribes por WhatsApp o Facebook, esas empresas tratan tus datos según sus propias políticas.`,
      ],
      [
        "Conservación y seguridad",
        `Conservamos los datos solo el tiempo necesario para atender tu solicitud, operar el pedido, resolver reclamos y cumplir obligaciones legales; después se eliminan o anonimizan. Aplicamos medidas para restringir el acceso; ningún sistema es infalible.`,
      ],
      [
        "Derechos ARCO y revocación",
        `Puedes solicitar acceso, rectificación, cancelación u oposición, revocar tu consentimiento y limitar el uso de tus datos por ${privacyChannel}. Incluye tu nombre, un medio para responderte, el derecho que quieres ejercer, los datos para localizar tu información y un documento que acredite tu identidad o representación (pregunta cómo entregarlo de forma segura). Responderemos en un máximo de 20 días hábiles y, si procede, lo haremos efectivo en los 15 días hábiles siguientes; la ley permite ampliar cada plazo una vez. El trámite es gratuito. Si no estás conforme con la respuesta o no la recibes, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno en los plazos que marca la ley.`,
      ],
      [
        "Analítica del sitio",
        "Contamos estadísticas básicas de todas las visitas: páginas visitadas, tiempo en página, velocidad y errores, independientemente de la elección en el aviso. Esta medición no usa cookies ni identifica a las personas. Lovable recoge estos datos para nosotros; su política de privacidad, https://lovable.dev/privacy, explica cómo los trata. Se registran también origen de la visita, país, navegador, sistema operativo y tipo de dispositivo. Los datos detallados se conservan 90 días y los resúmenes diarios un año.",
      ],
      [
        "Tus elecciones de medición",
        "Donde solicitamos permiso antes, solo registramos clics después de aceptar. En otros lugares se registran hasta que rechazas. Si tu navegador envía una señal de Control de Privacidad Global, no se registran estos clics. La elección se guarda en tu navegador durante 6 meses después de rechazar y 12 meses después de aceptar. Puedes cambiarla en “Configuración de cookies”, al pie del sitio.",
      ],
      [
        "Cookie necesaria y navegador",
        "Nuestro proveedor de alojamiento establece una cookie estrictamente necesaria para que todas las páginas que abras correspondan a la misma versión del sitio. No contiene información sobre ti y caduca en un máximo de 7 días. Puedes administrar o desactivar cookies desde la configuración de tu navegador; bloquear las necesarias puede afectar el funcionamiento.",
      ],
      [
        "Cambios al aviso",
        `Publicaremos los cambios en esta página con su fecha y, cuando corresponda, te avisaremos por el medio de contacto que nos hayas dado.`,
      ],
    ],
  },
  "terminos-y-condiciones": {
    title: "Términos y condiciones",
    intro:
      "Reglas de uso del sitio y de la plataforma Acámbaro Go. Vigentes a partir del 23 de diciembre de 2026.",
    sections: [
      [
        "La plataforma",
        "Acámbaro Go es una plataforma tecnológica de intermediación entre clientes, locales y repartidores en Acámbaro, Guanajuato. El local ofrece y prepara los productos; el repartidor realiza la entrega. Moto-taxi y membresía Plus son próximamente y no se pueden contratar actualmente. Este sitio recibe solicitudes de afiliación y contacto; no confirma ni cobra pedidos.",
      ],
      [
        "Edad y registro",
        "El uso requiere 18 años o autorización del padre, madre o tutor. Cuando exista registro en la app, debes proporcionar datos veraces, mantenerlos actualizados y proteger tus credenciales. No suplantes identidades ni uses datos ajenos sin autorización.",
      ],
      [
        "Pedidos y mandados",
        `Por ahora los pedidos y mandados se solicitan y confirman por ${wa}. En la app prevista elegirás un local, sus productos y tu dirección, revisarás el total y confirmarás. La disponibilidad la confirma el local. Los mandados se cotizan por distancia y paradas antes de aceptar. No se realizan encargos ilícitos o que comprometan la seguridad.`,
      ],
      [
        "Precios y pagos",
        `Los productos mantienen el precio de mostrador. El envío por zona inicia desde $25 MXN en zona Centro y la cuota de servicio es fija de $5 MXN por pedido. Todos los precios mostrados incluyen IVA. El total se informa antes de confirmar. Se contempla efectivo y transferencia; cualquier otro medio y los datos para pagar se confirman antes del pedido.`,
      ],
      [
        "Entrega y ubicación",
        `Los tiempos son estimados y dependen de preparación, disponibilidad, tráfico, distancia y clima. Puedes dar permiso de ubicación o escribir tu dirección. La ubicación se comparte solo con quien atiende el pedido, no para publicidad; el seguimiento es únicamente durante el servicio. La cobertura y el horario se confirman al pedir.`,
      ],
      [
        "Cancelaciones y reembolsos",
        `Solicita la cancelación por ${wa}. Las condiciones dependen del estado del pedido; consulta la política de cancelaciones y devoluciones. Cualquier cargo se informa antes de contratar. No se limitan tus derechos legales.`,
      ],
      [
        "Responsabilidades",
        "El local responde por calidad, preparación, menú y facturación de su compra; el repartidor, por el trato y entrega según lo acordado; la plataforma, por su intermediación, cuotas y soporte. El cliente proporciona dirección correcta y facilita recepción y pago. Cualquier limitación se aplica solo dentro de lo permitido por la ley.",
      ],
      [
        "Conducta y suspensión",
        `Se prohíben fraude, acoso, violencia, discriminación, publicaciones engañosas y uso ilícito. La plataforma puede investigar reportes y suspender el acceso cuando proceda, permitiendo aclaración. Clientes, locales, repartidores y conductores pueden reportar por ${wa}.`,
      ],
      [
        "Propiedad intelectual",
        "La marca y los contenidos pertenecen a sus titulares. No se autoriza su reproducción o uso comercial sin permiso. Los locales deben contar con derechos sobre el material que proporcionan.",
      ],
      [
        "Cambios y jurisdicción",
        `Los cambios se publican aquí con su fecha de vigencia. Aplica la legislación mexicana, incluida la Ley Federal de Protección al Consumidor, y son competentes las autoridades y tribunales del estado de Guanajuato, sin afectar la competencia de la PROFECO ni derechos irrenunciables del consumidor. Responsable: ${responsible}. Domicilio: ${address}.`,
      ],
    ],
  },
  "terminos-locales": {
    title: "Términos para locales afiliados",
    intro:
      "Tu negocio, tus precios. Condiciones base de afiliación; las particulares se acuerdan por escrito antes de contratar.",
    sections: [
      [
        "Sin comisión",
        "Acámbaro Go cobra 0% de comisión sobre la venta del local. El local recibe el 100% de su venta y mantiene sus precios de mostrador. Envío y cuota de servicio al cliente se presentan separados de los productos.",
      ],
      [
        "Alta y requisitos",
        `El registro es gratuito. Se requiere identificación del responsable, datos del negocio, dirección, horarios, menú y cuenta o método para recibir pagos. Al revisar tu solicitud te informamos el proceso de verificación y el tiempo de alta. No envíes documentos de identidad por el formulario inicial; te indicaremos un canal adecuado.`,
      ],
      [
        "Planes opcionales",
        `Plan Básico: gratis, listado con menú limitado. Plan Socio: cuota fija opcional de $199 a $349 MXN al mes con menú completo, mejor posición, promociones y reportes, sin porcentaje sobre ventas; el precio y alcance se acuerdan por escrito antes de contratar. Publicidad semanal: impulsos desde $100 MXN, servicio opcional. Todos los precios incluyen IVA.`,
      ],
      [
        "Obligaciones del local",
        "Ofrecer productos de calidad, mantener menú, precios y horarios actualizados, informar disponibilidad, respetar los precios de mostrador y coordinar tiempos de preparación. Cumplir las normas aplicables a su giro, embalaje e inocuidad. Atender errores de producto y facturar la compra cuando corresponda.",
      ],
      [
        "Pagos y facturación",
        `El método, calendario de liquidación y comprobantes de venta se acuerdan por escrito con cada local antes de recibir pedidos. La plataforma factura sus propios servicios opcionales; solicítalo por ${wa}. No se deduce comisión de la venta.`,
      ],
      [
        "Datos, baja y cambios",
        `Los datos de clientes se usan únicamente para atender pedidos, sin publicidad no autorizada. La baja y la cancelación de servicios opcionales se solicitan por ${wa}. Los cambios se comunican antes de aplicarse. Aplica la legislación mexicana y la jurisdicción de Guanajuato.`,
      ],
    ],
  },
  "terminos-repartidores": {
    title: "Términos para repartidores",
    intro:
      "Condiciones base de colaboración para repartidores. La relación efectiva se rige por la ley aplicable.",
    sections: [
      [
        "Relación independiente",
        `El esquema es de colaboración independiente, no laboral: tú decides cuándo te conectas y qué envíos aceptas. Esto no elimina derechos que la ley te reconozca. La Ley Federal del Trabajo regula el trabajo en plataformas digitales y considera persona trabajadora, con derechos y seguridad social, a quien genera ingresos netos mensuales de al menos un salario mínimo mensual de la Ciudad de México, en los términos que la propia ley establece. En ese caso se aplica la ley por encima de estos términos.`,
      ],
      [
        "Requisitos",
        `Identificación, datos de contacto y vehículo adecuado; para motocicleta, licencia vigente y casco. Debes proporcionar datos veraces y cumplir las normas de tránsito. Cualquier verificación adicional se informa antes del alta.`,
      ],
      [
        "Pago por envío",
        `El pago por envío se comunica antes de que aceptes. El monto, calendario y forma de pago y los gastos a cargo de cada parte se acuerdan por escrito antes de iniciar. No se prometen ingresos.`,
      ],
      [
        "Entrega y trato",
        `Recoge y transporta con cuidado, respeta el pedido y sus datos, coordina la entrega y trata a todas las personas con respeto. No conduzcas bajo efectos de alcohol o sustancias ni aceptes encargos ilícitos. Reporta incidentes por ${wa}; en una emergencia llama al 911.`,
      ],
      [
        "Ubicación y privacidad",
        "En la app prevista, tu ubicación se comparte con el cliente solo durante el pedido activo. Fuera de servicio no se rastrea. Los datos se conservan únicamente para operación, reclamos y obligaciones legales, y luego se eliminan o anonimizan. Puedes revocar el permiso y ejercer ARCO; la revocación puede impedir el seguimiento durante servicio.",
      ],
      [
        "Baja y aclaraciones",
        `Fraude, violencia, incumplimientos graves de seguridad o manejo indebido de datos pueden motivar revisión y baja, con oportunidad de aclarar. Puedes darte de baja cuando quieras por ${wa}, sin perder pagos ya generados. Aplica la legislación mexicana y la jurisdicción de Guanajuato.`,
      ],
    ],
  },
  cancelaciones: {
    title: "Cancelaciones y devoluciones",
    intro:
      "Qué pasa si cancelas o si algo sale mal con tu pedido. No restringe tus derechos como consumidor.",
    sections: [
      [
        "Antes de preparar o iniciar",
        `Puedes cancelar sin costo antes de que el local comience a preparar y antes de que inicie el mandado o despacho. Pídelo por ${wa}; te confirmaremos el estado del pedido y la cancelación.`,
      ],
      [
        "Pedido preparado o en camino",
        `Si ya se preparó, compró o salió, revisamos los costos efectivamente generados y las condiciones que te informamos antes de confirmar. No hay cargos automáticos.`,
      ],
      [
        "Producto equivocado o en mal estado",
        `Reporta el problema por ${wa} con la fecha del pedido, descripción y evidencia disponible. Coordinamos con el local la corrección, reposición o reembolso que proceda. Conserva el producto cuando sea seguro hacerlo.`,
      ],
      [
        "Reembolsos",
        `Cuando procedan, te informamos el importe, medio de devolución y plazo. Los tiempos que dependan de bancos pueden variar.`,
      ],
      [
        "Mandados y servicios futuros",
        "Los mandados se revisan según compras realizadas, distancia y paradas acordadas. Moto-taxi no está disponible; sus reglas de espera y cancelación deberán definirse antes del lanzamiento.",
      ],
      [
        "Reclamos y seguimiento",
        `Atención: ${responsible}, ${wa}. Cada reclamo se atiende según sus circunstancias y la Ley Federal de Protección al Consumidor; también puedes acudir a la PROFECO. La factura de productos corresponde al local y la de la cuota de servicio a la plataforma.`,
      ],
    ],
  },
  "terminos-moto-taxi": {
    title: "Términos del servicio de moto-taxi",
    intro:
      "PRÓXIMAMENTE. Hoy no se pueden solicitar ni contratar viajes. Estas son las reglas previstas y se completarán antes del lanzamiento.",
    sections: [
      [
        "Intermediación y disponibilidad",
        `Acámbaro Go prevé intermediar viajes cortos en motocicleta dentro de Acámbaro. El lanzamiento, las zonas y los horarios dependen de contar con las autorizaciones y cumplir la normativa estatal y municipal de movilidad.`,
      ],
      [
        "Conductores y verificación",
        `Se prevé verificar identificación, licencia de motociclista vigente y datos de la moto. El pasajero deberá ver nombre, foto y placas antes de abordar.`,
      ],
      [
        "Seguridad",
        `Casco obligatorio para conductor y pasajero; el conductor lleva casco extra. Se prevé compartir el viaje con un contacto, botón de ayuda y calificación mutua; estas funciones aún no existen. La cobertura de seguro se informará antes del lanzamiento; no se promete cobertura no contratada.`,
      ],
      [
        "Reglas de viaje",
        `Un pasajero por viaje y equipaje ligero, sin superar la capacidad segura de la motocicleta. Las reglas sobre menores de edad se publicarán antes del lanzamiento, conforme a la normativa vigente.`,
      ],
      [
        "Tarifas y cancelaciones",
        `La tarifa por zona y distancia se presentará antes de confirmar. Las reglas de espera, cancelación y reembolso, y las condiciones económicas para conductores, se publicarán antes del lanzamiento.`,
      ],
      [
        "Ubicación y responsabilidades",
        "Solo se comparte ubicación con quien atiende el viaje y con el contacto elegido por el pasajero durante el viaje. No se vende para publicidad ni se rastrea fuera de servicio. La plataforma responde por la intermediación; conductor y pasajero cumplen sus obligaciones de seguridad, sin excluir derechos que la ley proteja.",
      ],
      [
        "Ayuda y legislación",
        `En una emergencia llama al 911. Dudas y reportes: ${wa}. Se aplica la legislación mexicana y la jurisdicción competente en Guanajuato.`,
      ],
    ],
  },
};

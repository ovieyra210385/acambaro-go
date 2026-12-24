import { business, site, zones } from "./site";

const wa = `WhatsApp ${site.phoneDisplay}`;
const responsible = `${business.legalName} (RFC ${business.rfc}), que opera Acámbaro Go`;
const address = business.legalAddress;
const privacyChannel = `el correo ${business.email}`;
const responsibleFooter = `Responsable: ${business.legalName}, ${business.legalAddress}. Correo: ${business.email}.`;
const invoicing = `El local factura el producto. ${business.legalName} factura el envío y la cuota de servicio: solicítalo al correo ${business.email} con tu RFC, razón social, régimen fiscal, uso de CFDI y correo de envío. La factura se emite en un plazo de 5 días hábiles, dentro del mismo mes de la compra, así que pídela con tiempo.`;
const rates = `${zones.map((z) => `${z.name}: ${z.price}`).join("; ")} (la Zona 3 se cotiza según distancia antes de confirmar)`;
const errands =
  "Mandados: base de $25 MXN en zona Centro, $5 MXN por kilómetro extra fuera de zona y $10 MXN por parada extra, siempre cotizados antes de confirmar.";

export const legalContent: Record<
  string,
  { title: string; intro: string; updatedAt?: string; sections: [string, string][] }
> = {
  "aviso-de-privacidad": {
    title: "Aviso de privacidad",
    updatedAt: "24 de diciembre de 2026",
    intro:
      "Cómo tratamos tus datos personales, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares publicada el 20 de marzo de 2025.",
    sections: [
      [
        "Responsable de tus datos",
        `${responsible}, con domicilio en ${address}, es responsable del tratamiento de tus datos personales. Contacto de privacidad: ${privacyChannel}.`,
      ],
      [
        "Datos que recabamos",
        `Recabamos nombre, teléfono o WhatsApp, correo electrónico (incluyendo el vinculado cuando inicias sesión con Google), dirección de entrega, datos del negocio y datos de registro de repartidores y conductores. En la app también se prevé tratar el identificador de notificaciones del dispositivo (FCM) y las fotografías que selecciones voluntariamente para evidencia de entrega o catálogo del menú. Para facturar pedimos RFC, razón social, régimen fiscal, uso de CFDI y correo. A repartidores y conductores se les pide además INE, licencia de motociclista, comprobante de domicilio y cuenta para recibir pagos. Para la operación en la app se prevé tratar ubicación en primer plano y datos del vehículo. Los pagos con tarjeta, cuando estén disponibles, serán procesados directamente por la pasarela integrada (Mercado Pago o Stripe); Acámbaro Go no almacenará los datos completos de tu tarjeta. No envíes documentos ni información sensible en los formularios del sitio.`,
      ],
      [
        "Para qué los usamos",
        `Las finalidades primarias son procesar pedidos y mandados, coordinar entregas, afiliar locales, registrar repartidores y conductores interesados, atender mensajes, facturación y reclamos. Las promociones son una finalidad secundaria: puedes negarte o revocar tu autorización por ${privacyChannel}, sin que esto impida la atención de tu solicitud. Los formularios actuales no te inscriben a promociones.`,
      ],
      [
        "Tu ubicación y tu control",
        "En la app Acámbaro Go se prevé solicitar permiso de ubicación en primer plano (nunca en segundo plano) para mostrar locales cercanos, fijar puntos de recolección o entrega, calcular envío por zona y distancia, asignar repartidor o conductor y brindar seguimiento en tiempo real. Si lo niegas, podrás ingresar tu dirección manualmente. La ubicación del repartidor o conductor solo se compartirá con el cliente durante un pedido o viaje activo; fuera de servicio no se rastreará. Puedes desactivar el permiso en cualquier momento desde la configuración de tu teléfono y ejercer derechos ARCO sobre estos datos. El sitio informativo actual no solicita ni rastrea tu ubicación.",
      ],
      [
        "Con quién se comparte",
        `Solo se comparten los datos necesarios con el local, repartidor o conductor que atienda tu pedido o viaje, y con los proveedores que permiten operar el servicio. La ubicación no se vende ni se comparte para publicidad. Podrán existir transferencias requeridas por autoridades o permitidas sin consentimiento por la ley. Las solicitudes del sitio se guardan en Lovable Cloud y se usan para generar una notificación por correo al responsable para atenderlas. Cuando está configurado el envío, Resend recibe el nombre, contacto y detalles de la solicitud para entregar esa notificación. Si escribes por WhatsApp o Facebook, esas empresas tratan tus datos según sus propias políticas. En la app móvil se prevé operar con proveedores de infraestructura y servicios esenciales: autenticación, base de datos y almacenamiento de imágenes, Google Maps (mapas y coordenadas), Firebase Cloud Messaging (notificaciones de pedidos y viajes) y Mercado Pago / Stripe (procesamiento de pagos). Acámbaro Go no autoriza el uso de los datos que comparte con estos proveedores para fines publicitarios propios de ellos; cada proveedor aplica también su propia política de privacidad.`,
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
        "Eliminación de cuenta y datos",
        "Puedes solicitar la eliminación de tu cuenta y datos escribiendo a proteusdigital@yandex.com. En la app se prevé habilitar esta solicitud directamente en Perfil > Eliminar mi cuenta. Al confirmar la eliminación, tu cuenta de acceso se elimina de forma permanente y tus datos personales se borran o anonimizan, conservando únicamente los registros que debamos mantener por obligaciones fiscales o prevención de fraude conforme a la ley.",
      ],
      [
        "Analítica del sitio",
        "Contamos estadísticas básicas de todas las visitas: páginas visitadas, tiempo en página, velocidad y errores, independientemente de la elección en el aviso. Esta medición no usa cookies, no almacena nada en tu dispositivo, no conserva direcciones IP ni identifica a las personas. Lovable recopila estos datos para nosotros; su política de privacidad explica cómo los trata. Se registran también origen de la visita, país, navegador, sistema operativo y tipo de dispositivo. Los datos detallados se conservan 90 días y los resúmenes diarios un año.",
      ],
      [
        "Tus elecciones de medición",
        "En este sitio solicitamos permiso a todas las personas: solo registramos clics después de aceptar. Si tu navegador envía una señal de Control de Privacidad Global, no se registran estos clics. La elección se guarda en tu navegador durante 6 meses después de rechazar y 12 meses después de aceptar. Puedes cambiarla en “Configuración de cookies”, al pie del sitio.",
      ],
      [
        "Tipografía del sitio",
        "El sitio carga la tipografía Poppins mediante Google Fonts. Al solicitarla, tu navegador comunica a Google tu dirección IP, la dirección solicitada y encabezados técnicos, incluidos el navegador, sistema operativo y la página de origen. Google Fonts no establece ni registra cookies y no utiliza esta información para perfiles o publicidad dirigida. Esta carga es independiente de la analítica de Lovable.",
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
    updatedAt: "24 de diciembre de 2026",
    intro:
      "Reglas de uso del sitio y de la plataforma Acámbaro Go. Vigentes a partir del 24 de diciembre de 2026.",
    sections: [
      [
        "La plataforma",
        "Acámbaro Go es una plataforma tecnológica de intermediación entre clientes, locales, repartidores y conductores en Acámbaro, Guanajuato. El local ofrece y prepara los productos; el repartidor o conductor realiza la entrega o traslado. A través de la app móvil se prevé operar pedidos a locales, mandados, viajes en moto-taxi, la membresía Acámbaro Go Plus y paquetes de Impulso / Socio Go para negocios. Moto-taxi, Plus y los pagos con tarjeta siguen anunciados como próximamente hasta confirmar su disponibilidad. El sitio web informativo recibe solicitudes de afiliación y contacto; no confirma ni cobra pedidos.",
      ],
      [
        "Edad y registro",
        `El servicio es para personas mayores de 18 años. Las personas menores solo pueden usarlo con autorización de su padre, madre o tutor. Debes proporcionar datos veraces, mantenerlos actualizados y no usar datos ajenos sin autorización.`,
      ],
      [
        "Pedidos y mandados",
        `En la app Acámbaro Go elegirás un local, sus productos o el servicio de mandado o moto-taxi cuando esté disponible, fijarás tu dirección, revisarás el total y confirmarás. La disponibilidad la confirma el local. Los mandados se cotizan por distancia y paradas antes de aceptar. No se realizan encargos o traslados ilícitos ni que comprometan la seguridad. Para solicitar pedidos por el canal actual, soporte adicional o seguimiento de afiliaciones también atendemos en ${wa}.`,
      ],
      [
        "Precios y pagos",
        `Los productos mantienen el precio de mostrador. Envío por zona: ${rates}. La cuota de servicio es fija de $5 MXN por pedido. ${errands} Todos los precios incluyen IVA y el total se informa antes de confirmar. Puedes pagar en efectivo contra entrega o por transferencia; cuando esté disponible el pago con tarjeta, se realizará mediante la pasarela integrada en la app (Mercado Pago o Stripe). Las membresías Acámbaro Go Plus, cuando estén disponibles, tendrán un tope de 4 envíos gratis en pedidos participantes, sujeto a monto mínimo de $120 MXN y exclusión de Zona 3. Las membresías y los paquetes de impulso para locales se activan únicamente tras la confirmación del pago.`,
      ],
      [
        "Entrega y ubicación",
        `Los tiempos son estimados y dependen de preparación, disponibilidad, tráfico, distancia y clima. Al lanzamiento la cobertura regular es la cabecera urbana de Acámbaro (Zonas 1 y 2); la Zona 3 requiere cotización previa. Atención y soporte: ${business.hours}. Puedes dar permiso de ubicación o escribir tu dirección. La ubicación se comparte solo con quien atiende el pedido, no para publicidad, y el seguimiento es únicamente durante el servicio.`,
      ],
      [
        "Cancelaciones y reembolsos",
        `Puedes cancelar sin costo mientras el local no haya empezado a preparar tu pedido. Las demás condiciones están en la política de cancelaciones y devoluciones. No se limitan tus derechos legales.`,
      ],
      ["Facturación", `${invoicing}`],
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
        `Los cambios se publican aquí con su fecha de vigencia. Aplica la legislación mexicana, incluida la Ley Federal de Protección al Consumidor, y son competentes las autoridades y tribunales del estado de Guanajuato, sin afectar la competencia de la PROFECO ni derechos irrenunciables del consumidor. Responsable: ${responsible}. Domicilio: ${address}. Contacto: ${business.email}.`,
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
        `El registro es gratuito. Se requiere identificación del responsable, datos del negocio, dirección, horarios, menú y cuenta o método para recibir pagos. El alta toma de 24 a 48 horas hábiles después de completar el registro y entregar los datos. No envíes documentos de identidad por el formulario inicial; te indicaremos un canal adecuado.`,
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
        `El local recibe el 100% de su venta, sin comisión. Si el cliente paga en efectivo, el repartidor entrega al local el monto del producto al cierre del día; si paga por transferencia, el pago del producto va directo a la cuenta del local. La plataforma solo retiene la cuota de servicio y su margen del envío, liquidados en el corte semanal. ${invoicing}`,
      ],
      [
        "Datos, baja y cambios",
        `Los datos de clientes se usan únicamente para atender pedidos, sin publicidad no autorizada. La baja y la cancelación de servicios opcionales se solicitan por ${wa}. Los cambios se comunican antes de aplicarse. Aplica la legislación mexicana y la jurisdicción de Guanajuato. ${responsibleFooter}`,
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
        `Ser mayor de edad y contar con INE, licencia de motociclista vigente, casco, moto propia en buen estado, comprobante de domicilio, smartphone con datos y cuenta para recibir pagos. Debes proporcionar datos veraces y cumplir las normas de tránsito.`,
      ],
      [
        "Pago por envío",
        `Pago por envío según la zona: Zona 1, $18 MXN; Zona 2, $22 MXN; Zona 3, de $28 a $32 MXN. El corte y el pago son semanales. No se prometen ingresos.`,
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
        `Fraude, violencia, incumplimientos graves de seguridad o manejo indebido de datos pueden motivar revisión y baja, con oportunidad de aclarar. Puedes darte de baja cuando quieras por ${wa}, sin perder pagos ya generados. Aplica la legislación mexicana y la jurisdicción de Guanajuato. ${responsibleFooter}`,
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
        `Puedes cancelar sin costo siempre que el local aún no haya empezado a preparar tu pedido. Pídelo por ${wa}; te confirmaremos el estado del pedido y la cancelación.`,
      ],
      [
        "Pedido preparado o en camino",
        `Si el pedido ya se preparó, se cobra el producto. El envío solo se cobra si el repartidor ya salió.`,
      ],
      [
        "Producto equivocado o en mal estado",
        `Reporta el problema por ${wa} con la fecha del pedido, descripción y evidencia disponible. Coordinamos con el local la corrección, reposición o reembolso que proceda. Conserva el producto cuando sea seguro hacerlo.`,
      ],
      [
        "Reembolsos",
        `Cuando procedan, los reembolsos se hacen por transferencia en un plazo de 3 a 5 días hábiles.`,
      ],
      [
        "Mandados y servicios futuros",
        "Los mandados se revisan según compras realizadas, distancia y paradas acordadas. Moto-taxi no está disponible; sus reglas de espera y cancelación deberán definirse antes del lanzamiento.",
      ],
      [
        "Reclamos y seguimiento",
        `Atención: ${responsible}. Domicilio: ${address}. ${wa} o ${business.email}, ${business.hours.toLowerCase()}. Cada reclamo se atiende según sus circunstancias y la Ley Federal de Protección al Consumidor; también puedes acudir a la PROFECO. ${invoicing}`,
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
        `Equipaje ligero, sin superar el número de personas que permite la ley ni la capacidad segura de la motocicleta. Las personas menores de edad solo podrán viajar acompañadas de un adulto, siempre que la ley y la capacidad de la moto lo permitan.`,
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
        `En una emergencia llama al 911. Dudas y reportes: ${wa}. Se aplica la legislación mexicana y la jurisdicción competente en Guanajuato. ${responsibleFooter}`,
      ],
    ],
  },
};

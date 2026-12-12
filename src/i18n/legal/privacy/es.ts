/**
 * @file Spanish (Spain) «Política de privacidad», translated from `en.ts`.
 *
 * Same sections, blocks, slots and tags as `en.ts`; only the words are translated.
 * Since 2026-12-12 it names the country the server works out from the request's IP address (country only, the IP not stored).
 */
import type { LegalDocument } from "../../types";

/** The Spanish «Privacy Policy» document. */
export const privacyEs: LegalDocument = {
  intro:
    "Esta política explica qué ocurre con tu información cuando juegas a los juegos de Kitto, visitas kitto.studio o nos escribes. En pocas palabras: tu progreso se queda en tu dispositivo. El juego nos envía estadísticas sobre cómo se juega e informes de errores bajo un ID de jugador aleatorio. Puedes desactivarlo en los ajustes del juego.",
  inShort: [
    "Nuestros juegos guardan el progreso y los ajustes solo en tu dispositivo.",
    "El juego nos envía estadísticas de juego e informes de errores bajo un ID de jugador aleatorio. No es tu nombre, ni tu correo electrónico, ni tu dispositivo.",
    "Puedes desactivar las analíticas en los ajustes del juego en cualquier momento.",
    "Sin cuentas, sin publicidad, sin rastreo entre apps. No vendemos ni compartimos tus datos.",
    "Si nos escribes, usamos tu dirección solo para responderte."
  ],
  sections: [
    {
      id: "who",
      heading: "Quiénes somos",
      blocks: [
        {
          kind: "paragraph",
          html: "Kitto Studio es un pequeño estudio familiar. Hacemos juegos de puzles para móviles. Kitto Studio está gestionado por una persona física, Hanna Kucherenko, Calle Ventura Selva González 9, Bungalow 28, 03130 Gran Alacant, Santa Pola (Alicante), España, que es la responsable de la información descrita en esta política y la responsable del tratamiento de estos datos. Puedes contactar con nosotros en {email:support}."
        }
      ]
    },
    {
      id: "scope",
      heading: "Qué cubre esta política",
      blocks: [
        { kind: "paragraph", html: "Esta política se aplica a:" },
        {
          kind: "list",
          items: [
            'Nuestros juegos. Sus ID de app empiezan por studio.kitto, por ejemplo <span translate="no">studio.kitto.memorymissing</span>. Nuestro primer juego es A Memory Missing: Merge Game. Aún no se ha publicado.',
            "Nuestro sitio web, kitto.studio.",
            "Los correos que envíes a {email:support}."
          ]
        }
      ]
    },
    {
      id: "games",
      heading: "Qué se queda en tu dispositivo",
      blocks: [
        {
          kind: "paragraph",
          html: "Nuestros juegos guardan tu progreso y tus ajustes solo en tu dispositivo. No nos los envían ni a nosotros ni a nadie más."
        },
        {
          kind: "list",
          items: [
            "<strong>Sin cuentas.</strong> Nunca te registras ni inicias sesión.",
            "<strong>Sin publicidad.</strong> Nuestros juegos no muestran anuncios y no usan tu ID de publicidad.",
            "<strong>Sin rastreo.</strong> No te seguimos a través de otras apps, juegos ni sitios web.",
            "<strong>Sin SDK que recopilen datos.</strong> No usamos SDK de terceros que recopilen datos personales. Las analíticas son nuestras y funcionan en nuestro propio servidor."
          ]
        }
      ]
    },
    {
      id: "analytics",
      heading: "Qué nos envía el juego",
      blocks: [
        {
          kind: "paragraph",
          html: 'Nuestros juegos usan Moku Analytics, nuestra propia herramienta. Envía lo siguiente a nuestro servidor en <span translate="no">analytics.kitto.studio</span>:'
        },
        {
          kind: "list",
          items: [
            "<strong>Un ID de jugador aleatorio.</strong> Consulta la sección siguiente.",
            "<strong>Cómo se juega.</strong> Cuándo empieza y termina una sesión, qué pasos del juego empiezas, terminas o fallas, la moneda del juego que ganas y gastas, las ofertas que ves y abres.",
            "<strong>Compras.</strong> Que una compra se inició, se completó, falló o se canceló y qué producto era. Ni el precio ni los datos de pago.",
            "<strong>Datos técnicos.</strong> La versión del juego, iOS o Android y su versión, el modelo del dispositivo cuando el juego puede leerlo, la cantidad de memoria, el idioma del juego, la región configurada en los ajustes de tu dispositivo, la velocidad de fotogramas y el uso de memoria.",
            "<strong>Tu país.</strong> Cuando el juego envía estadísticas, nuestro servidor calcula tu país a partir de la dirección IP de la petición. Solo el país, nada más preciso: ni ciudad, ni zona, ni coordenadas. Si usas una VPN, es el país de la VPN.",
            "<strong>Informes de errores.</strong> El tipo de error, el mensaje de error y el lugar en nuestro código, la pantalla en la que estabas y los últimos eventos del juego antes del error."
          ]
        },
        { kind: "paragraph", html: "Qué no recopilamos:" },
        {
          kind: "list",
          items: [
            "Tu dirección IP no se guarda. La usamos solo para calcular tu país y para limitar cuántas peticiones llegan desde una misma dirección. No recopilamos tu ubicación precisa: ni GPS, ni ciudad, ni dirección postal.",
            "Ni nombre, ni correo electrónico, ni número de teléfono, ni contactos, ni fotos.",
            "Ni ID de publicidad ni ID del dispositivo.",
            "Ningún texto que escribas. El juego no tiene chat."
          ]
        }
      ]
    },
    {
      id: "player-id",
      heading: "Tu ID de jugador",
      blocks: [
        {
          kind: "list",
          items: [
            "El juego crea un ID de jugador aleatorio la primera vez que envía analíticas. Son 22 caracteres aleatorios.",
            "Se guarda en los datos guardados del juego en tu dispositivo. Puedes verlo en los ajustes del juego.",
            "Se crea para un solo juego. Otro juego de Kitto tiene un ID distinto, y no los vinculamos.",
            "No está ligado a tu dispositivo, tu nombre, tu correo electrónico ni tu ID de publicidad.",
            "El juego lo sustituye por un nuevo ID aleatorio cada 13 meses. Después de eso te vemos como un jugador nuevo.",
            "Si eliminas tus datos en los ajustes del juego, este ID se borra. Si más adelante vuelves a activar las analíticas, el juego crea un nuevo ID aleatorio."
          ]
        },
        {
          kind: "paragraph",
          html: "El ID no nos dice quién eres. Pero marca los registros de un jugador, así que la ley trata estos registros como datos personales."
        }
      ]
    },
    {
      id: "purposes",
      heading: "Por qué usamos estos datos",
      blocks: [
        { kind: "paragraph", html: "Usamos los datos para tres cosas:" },
        {
          kind: "list",
          items: [
            "para ver cómo se juega al juego, en forma de estadísticas, y así poder mejorarlo;",
            "para encontrar y corregir errores y pantallas lentas;",
            "para ver qué productos se compran."
          ]
        },
        {
          kind: "paragraph",
          html: "Nuestra base jurídica es nuestro interés legítimo en hacer un juego que funcione bien (artículo 6, apartado 1, letra f), del RGPD). La medición es limitada: solo para este juego, solo para nosotros, y el resultado son estadísticas sobre todos los jugadores en conjunto."
        },
        {
          kind: "paragraph",
          html: "Aparte, comprobamos las compras para frenar el fraude y marcamos una compra que parece falsa. Esto no forma parte de las estadísticas. Nuestra base jurídica es nuestro interés legítimo en prevenir el fraude (artículo 6, apartado 1, letra f), del RGPD)."
        },
        {
          kind: "paragraph",
          html: "No usamos los datos para publicidad. No elaboramos un perfil tuyo. No tomamos decisiones automatizadas sobre ti. No combinamos los datos con datos de otras fuentes."
        },
        {
          kind: "paragraph",
          html: "Abrimos los registros de un jugador solo en un caso: ese jugador escribió a soporte y nos envió su ID de jugador. Lo hacemos porque el jugador lo pidió."
        },
        {
          kind: "paragraph",
          html: "No tienes que darnos estos datos. El juego funciona igual con las analíticas desactivadas."
        }
      ]
    },
    {
      id: "opt-out",
      heading: "Cómo desactivar las analíticas",
      blocks: [
        {
          kind: "paragraph",
          html: "Abre los ajustes del juego y desactiva las analíticas."
        },
        {
          kind: "list",
          items: [
            "Mientras están desactivadas, el juego no envía analíticas: ni eventos, ni compras, ni informes de errores.",
            "Puedes volver a activarlas en cualquier momento. El juego usa entonces el mismo ID de jugador que antes. La excepción: si has eliminado tus datos en el juego, el ID es nuevo.",
            "El juego puede seguir pidiendo la hora actual a nuestro servidor. Esta petición no lleva ningún ID de jugador y no se guarda nada.",
            "Después de una compra, el juego la sigue comprobando con nuestro servidor (consulta «Compras»). Esta comprobación no lleva ningún ID de jugador."
          ]
        },
        {
          kind: "paragraph",
          html: "Este interruptor es la forma de oponerte a las analíticas. No necesitas escribirnos ni dar un motivo."
        }
      ]
    },
    {
      id: "retention",
      heading: "Cuánto tiempo los conservamos",
      blocks: [
        {
          kind: "list",
          items: [
            "Registros detallados, los eventos y los informes de errores tal como los envió el juego: hasta 30 días.",
            "Tu actividad por día: 32 días.",
            "Una línea para tu ID de jugador (primer día, último mes, versión del juego, plataforma, país): hasta que pasen 13 meses desde el último mes en que jugaste con ese ID. Nunca se guarda más de 25 meses desde tu primer día con ese ID.",
            "El registro de la comprobación de una compra se elimina 30 días después de la compra.",
            "Las estadísticas sobre todos los jugadores en conjunto no contienen tu ID de jugador. Las conservamos sin límite de tiempo."
          ]
        }
      ]
    },
    {
      id: "recipients",
      heading: "Quién recibe los datos",
      blocks: [
        {
          kind: "paragraph",
          html: 'Nuestro servidor y su base de datos funcionan en Cloudflare, en nuestra propia cuenta. Cloudflare trata los datos por nosotros y siguiendo nuestras instrucciones. La base de datos se almacena en la Unión Europea. Las peticiones viajan por la red de Cloudflare, que funciona en todo el mundo. Para las transferencias fuera de la UE, Cloudflare se basa en el EU-U.S. Data Privacy Framework (Marco de Privacidad de Datos UE-EE. UU.) y en cláusulas contractuales tipo. Las cláusulas forman parte del <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" rel="noopener">Cloudflare Data Processing Addendum</a>. Lee la <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Política de privacidad de Cloudflare</a>.'
        },
        {
          kind: "paragraph",
          html: "Nadie más recibe los datos. Ni redes publicitarias, ni empresas de analítica, ni intermediarios de datos. No vendemos tus datos y no los compartimos."
        }
      ]
    },
    {
      id: "purchases",
      heading: "Compras",
      blocks: [
        {
          kind: "paragraph",
          html: "Si un juego ofrece compras, las procesa el App Store de Apple o Google Play según sus propias condiciones. Nunca recibimos tus datos de pago."
        },
        {
          kind: "paragraph",
          html: "Después de una compra, el juego envía a nuestro servidor la confirmación de compra que recibió de la tienda. Nuestro servidor la comprueba con Apple o Google para detectar compras falsas. Esta comprobación no lleva ningún ID de jugador. Guardamos una forma irreversible del número de compra, el producto, el resultado de la comprobación y el día. Este registro no está vinculado a tu ID de jugador, así que una eliminación por ID de jugador no lo elimina. No guardamos la confirmación en sí y no guardamos ningún dato de la cuenta de la tienda."
        },
        {
          kind: "paragraph",
          html: 'Para saber cómo tratan tus datos Apple y Google, lee la <a href="https://www.apple.com/legal/privacy/" rel="noopener">Política de privacidad de Apple</a> y la <a href="https://policies.google.com/privacy" rel="noopener">Política de privacidad de Google</a>.'
        }
      ]
    },
    {
      id: "email",
      heading: "Cuando nos escribes",
      blocks: [
        {
          kind: "paragraph",
          html: "Si escribes a {email:support}, recibimos tu dirección de correo electrónico y tu mensaje. Solo los usamos para responderte. Nuestra base jurídica es nuestro interés legítimo en responder a las personas que nos escriben (artículo 6, apartado 1, letra f), del RGPD)."
        },
        {
          kind: "paragraph",
          html: "Los conservamos solo mientras los necesitemos para ayudarte. Los eliminamos cuando nos lo pidas."
        },
        {
          kind: "paragraph",
          html: "Si nos envías tu ID de jugador, lo usamos solo para encontrar tus registros y para hacer lo que nos has pedido. Tu correo queda entonces vinculado a ese ID en nuestro buzón hasta que el correo se elimine."
        }
      ]
    },
    {
      id: "website",
      heading: "Nuestro sitio web",
      blocks: [
        {
          kind: "paragraph",
          html: "kitto.studio es un sitio web estático. No usa cookies ni analíticas."
        },
        {
          kind: "paragraph",
          html: "Recuerda el tema y el idioma que eliges en el almacenamiento local de tu navegador. Esta información se queda en tu navegador y nosotros no podemos verla. Puedes borrarla cuando quieras en los ajustes del navegador."
        },
        {
          kind: "paragraph",
          html: 'Nuestro proveedor de alojamiento, Cloudflare, puede tratar datos técnicos, como direcciones IP, en los registros del servidor para mantener el sitio seguro y servírtelo. Lee la <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Política de privacidad de Cloudflare</a>.'
        }
      ]
    },
    {
      id: "children",
      heading: "Menores",
      blocks: [
        {
          kind: "paragraph",
          html: "Nuestros juegos están pensados para jugadores de 13 años o más. No están dirigidos a menores de 13 años y no recopilamos a sabiendas datos personales de menores."
        }
      ]
    },
    {
      id: "rights",
      heading: "Tus derechos",
      blocks: [
        {
          kind: "paragraph",
          html: "Según dónde vivas, por ejemplo en virtud del RGPD, del RGPD del Reino Unido o de la CCPA, tienes derecho a:"
        },
        {
          kind: "list",
          items: [
            "acceder a los datos personales que tenemos sobre ti y obtener una copia;",
            "rectificarlos;",
            "solicitar su supresión;",
            "recibir tus datos en un formato portable, cuando la ley dé este derecho;",
            "oponerte a la forma en que los usamos, o pedirnos que limitemos ese uso;",
            'presentar una reclamación ante una autoridad de control en materia de protección de datos. En España es la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>).'
          ]
        },
        { kind: "paragraph", html: "Cómo ejercerlos:" },
        {
          kind: "list",
          items: [
            "<strong>Para oponerte:</strong> desactiva las analíticas en los ajustes del juego.",
            "<strong>Para eliminar tus datos:</strong> abre los ajustes del juego y toca «Eliminar mis datos». El juego envía la solicitud a nuestro servidor la próxima vez que tenga conexión y desactiva las analíticas. Eliminamos los registros de tu ID de jugador en un plazo de 7 días desde que recibimos la solicitud. El juego no envía ninguna confirmación. Si quieres una, escríbenos en su lugar.",
            '<strong>Para obtener una copia o eliminar tus datos por correo:</strong> escribe a {email:support} e incluye tu ID de jugador. Lo encontrarás en los ajustes del juego. Respondemos en un plazo de 30 días. Los pasos están en <a href="{route:deleteData}">Eliminar tus datos</a>.',
            "Solo podemos encontrar tus registros del juego por el ID de jugador. Sin él no podemos saber qué registros son tuyos.",
            "No pedimos nada más: ni formulario, ni cuenta, ni documentos."
          ]
        }
      ]
    },
    {
      id: "changes",
      heading: "Cambios en esta política",
      blocks: [
        {
          kind: "paragraph",
          html: "Si cambiamos esta política, actualizaremos esta página y la fecha de «Última actualización» que aparece arriba."
        }
      ]
    },
    {
      id: "contact",
      heading: "Contacto",
      blocks: [
        { kind: "paragraph", html: "¿Preguntas sobre privacidad? Escribe a {email:support}." }
      ]
    }
  ]
};

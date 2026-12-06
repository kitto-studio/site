/**
 * @file Spanish (Spain) «Eliminar tus datos», translated from `en.ts`.
 *
 * Same sections, blocks, slots and tags as `en.ts`; only the words are translated. Menu labels are
 * the ones Android and iOS show in Spanish (Spain). The mail subject stays «Delete my data», the same
 * as `deleteData.mailSubject` in `locales/es.ts`; «Copy of my data» stays English the same way.
 */
import type { LegalDocument } from "../../types";

/** The Spanish «Delete your data» document. */
export const deleteDataEs: LegalDocument = {
  intro: "Esta página explica cómo eliminar tus datos de los juegos de Kitto Studio.",
  inShort: [
    "No hay cuentas, así que no hay ninguna cuenta que eliminar.",
    "Tu progreso y tus ajustes están solo en tu dispositivo. Puedes eliminarlos por tu cuenta con unos pocos toques.",
    "Las analíticas del juego se guardan en nuestro servidor bajo un ID de jugador aleatorio. Para eliminarlas, toca «Eliminar mis datos» en los ajustes del juego o envíanos el ID por correo.",
    "Desde el juego, las eliminamos en un plazo de 7 días. Por correo, las eliminamos en un plazo de 30 días y te enviamos una confirmación."
  ],
  sections: [
    {
      id: "what",
      heading: "Qué tenemos y qué no tenemos",
      blocks: [
        {
          kind: "paragraph",
          html: "Nuestros juegos no tienen cuentas. Tu progreso y tus ajustes se guardan solo en tu dispositivo."
        },
        {
          kind: "paragraph",
          html: 'En nuestro servidor tenemos las analíticas que envió el juego: estadísticas de juego, compras e informes de errores bajo tu ID de jugador aleatorio. Qué es esto se explica en nuestra <a href="{route:privacy}">Política de privacidad</a>.'
        }
      ]
    },
    {
      id: "analytics",
      heading: "Eliminar los datos de analíticas",
      blocks: [
        { kind: "paragraph", html: "<b>En el juego</b>" },
        {
          kind: "steps",
          items: [
            "Abre el juego y, después, los ajustes.",
            "Toca <b>Eliminar mis datos</b> y, después, <b>Eliminar</b>."
          ]
        },
        {
          kind: "list",
          items: [
            "El juego envía la solicitud a nuestro servidor la próxima vez que tenga conexión. Eliminamos los registros de tu ID de jugador en un plazo de 7 días desde que la recibimos.",
            "Las analíticas se desactivan. Tu progreso en el juego se mantiene.",
            "El juego no envía ninguna confirmación. Si quieres una, usa el correo."
          ]
        },
        { kind: "paragraph", html: "<b>Por correo</b>" },
        {
          kind: "steps",
          items: [
            "Abre el juego y, después, los ajustes. Busca tu <b>ID de jugador</b> y cópialo.",
            "Si no quieres que se recopilen datos nuevos, desactiva las analíticas en el mismo lugar.",
            "Escribe a {email:support} con el asunto «Delete my data» y pega el ID de jugador.",
            "Eliminaremos los registros de este ID en un plazo de 30 días y te enviaremos una confirmación."
          ]
        },
        {
          kind: "list",
          items: [
            "Envía el ID antes de eliminar el juego. El ID está en los datos guardados del juego. Sin él no podemos encontrar tus registros. En ese caso se eliminan en sus propios plazos, como dice la Política de privacidad.",
            "Si las analíticas siguen activadas, el juego sigue enviando datos después de la eliminación.",
            "Puedes pedir una copia de tus datos de la misma forma. Escribe «Copy of my data» en el asunto."
          ]
        }
      ]
    },
    {
      id: "android",
      heading: "Eliminar los datos del juego en Android",
      blocks: [
        {
          kind: "steps",
          items: [
            "Abre <b>Ajustes</b> en tu teléfono.",
            "Toca <b>Aplicaciones</b>.",
            "Busca el juego y tócalo, por ejemplo <b>A Memory Missing: Merge Game</b>.",
            "Toca <b>Almacenamiento</b>.",
            "Toca <b>Borrar almacenamiento</b>."
          ]
        },
        {
          kind: "paragraph",
          html: "O desinstala el juego: así se eliminan todos sus datos del teléfono. Los nombres de los menús pueden variar un poco según el teléfono."
        }
      ]
    },
    {
      id: "iphone",
      heading: "Eliminar los datos del juego en iPhone",
      blocks: [
        {
          kind: "steps",
          items: [
            "Mantén pulsado el icono del juego en la pantalla de inicio.",
            "Toca <b>Eliminar app</b>.",
            "En la ventana que aparece, toca <b>Eliminar app</b> y, después, <b>Eliminar</b>."
          ]
        },
        {
          kind: "paragraph",
          html: "Al eliminar la app, se borran todos sus datos del iPhone."
        }
      ]
    },
    {
      id: "email",
      heading: "Si nos has escrito",
      blocks: [
        {
          kind: "paragraph",
          html: "Si nos has enviado un correo, tenemos tu dirección de correo electrónico y tus mensajes. Para que los eliminemos:"
        },
        {
          kind: "steps",
          items: [
            "Escribe a {email:support} desde la misma dirección que usaste antes.",
            "Pon como asunto «Delete my data».",
            "Eliminaremos tus mensajes en un plazo de 30 días y te enviaremos una confirmación."
          ]
        }
      ]
    },
    {
      id: "kept",
      heading: "Qué se elimina y qué se conserva",
      blocks: [
        {
          kind: "list",
          items: [
            "Los registros guardados bajo tu ID de jugador en nuestro servidor: eventos, compras, informes de errores, actividad por día. Los eliminamos cuando nos lo pidas, en el juego o por correo.",
            "Tus correos y tu dirección de correo electrónico. Los eliminamos cuando nos lo pidas.",
            "El progreso y los ajustes de tus juegos. Los eliminas tú en tu dispositivo."
          ]
        }
      ]
    },
    {
      id: "questions",
      heading: "Preguntas",
      blocks: [
        {
          kind: "paragraph",
          html: 'Escribe a {email:support}. Cómo tratamos los datos se explica en nuestra <a href="{route:privacy}">Política de privacidad</a>.'
        }
      ]
    }
  ]
};

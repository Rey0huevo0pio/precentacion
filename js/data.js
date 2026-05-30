/**
 * data.js - Datos de la presentación del proceso de etiquetado
 * Contiene los 7 pasos del flujo + los 17 puntos de la OEA
 */
const APP_DATA = {
  title: 'Proceso de Etiquetado de Contenedores',
  subtitle: 'Diagrama de Flujo — Metodología en Cascada',

  steps: [
    {
      id: 1,
      title: 'Ingreso de la Mercancía a Patio de Contenedores',
      shortDesc: 'Se recibe la mercancía en el Patio 1 de contenedores, donde al momento de su ingreso se realiza la revisión de los 17 puntos establecidos.',
      image: 'https://portexlogistics.com/wp-content/uploads/2024/11/tautliner-VF-esp.webp',
      imageAlt: 'Documento de protocolo y normativas',
      icon: '📋',
      subTitle: 'Subejecución: Los 17 Puntos de la OEA',
      subItems: [
        { id: 'OEA-1',  title: 'Defensa',  },
        { id: 'OEA-2',  title: 'Llantas (tractor y remolque)' },
        { id: 'OEA-3',  title: 'Piso (Tractor)'},
        { id: 'OEA-4',  title: 'Tanque de gasolina'},
       
      ]
    },
    {
      id: 2,
      title: 'Almacenamiento del contenedor',
      shortDesc: 'El contenedor permanece resguardado en un área asignada.',
      image: 'https://media.istockphoto.com/id/1097671330/es/foto/muelle-de-contenedores.jpg?s=1024x1024&w=is&k=20&c=foleubzbFhKNxhHUL8Fk2PNhwoLSAaLWO43tqUspLHY=',
      imageAlt: 'Almacenamiento de contenedores en patio',
      icon: '🏗️',
      subTitle: 'Detalles del almacenamiento',
      subItems: [
        { id: 'ALM-1', title: 'Recepción', desc: 'Ingreso del contenedor al patio' },
        { id: 'ALM-2', title: 'Ubicación asignada', desc: 'Asignación de posición' },
        { id: 'ALM-3', title: 'Inspección visual', desc: 'Revisión preliminar del estado físico' },
        { id: 'ALM-4', title: 'Registro en sistema', desc: 'Actualización' }
      ]
    },
    {
      id: 3,
      title: 'Programación para el etiquetado',
      shortDesc: 'Se planifica el proceso que se realizará para el etiquetado de la mercancía dentro del patio de contenedores.',
      image: 'https://images.pexels.com/photos/5091536/pexels-photo-5091536.jpeg?auto=compress&cs=tinysrgb&w=600',
      imageAlt: 'Programación y calendario',
      icon: '📅',
      subTitle: 'Criterios de programación',
      subItems: [
        { id: 'PRO-1', title: 'Prioridad de carga', desc: 'Contenedores con carga' },
        { id: 'PRO-2', title: 'Disponibilidad de recursos', desc: 'Verificación de personal' },
        { id: 'PRO-3', title: 'Ventana de tiempo', desc: 'Asignación de franja horaria' },
        { id: 'PRO-4', title: 'Notificación', desc: 'Comunicación al equipo' }
      ]
    },
    {
      id: 4,
      title: 'Colocación del contenedor para etiquetado',
      shortDesc: 'Se ubica el contenedor en el área destinada para la desconsolidación de la mercancía.',
      image: 'https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=600',
      imageAlt: 'Colocación de contenedor en estación',
      icon: '🚛',
      subTitle: 'Proceso de colocación',
      subItems: [
        { id: 'COL-1', title: 'Movilización', desc: 'Traslado del contenedor' },
        { id: 'COL-2', title: 'Posicionamiento', desc: 'Colocación del contenedor' },
        { id: 'COL-3', title: 'Fijación', desc: 'Aseguramento del contenedor ' },
        { id: 'COL-4', title: 'Verificación', desc: 'Confirmación de que el contenedor' }
      ]
    },
    {
      id: 5,
      title: 'Proceso de Etiquetado',
      shortDesc: 'Se realiza el correcto etiquetado de la mercancía, asegurando su adecuada identificación y control.',
      image: 'https://images.pexels.com/photos/5677493/pexels-photo-5677493.jpeg?auto=compress&cs=tinysrgb&w=600',
      imageAlt: 'Proceso de etiquetado',
      icon: '🏷️',
      subTitle: 'Etapas del etiquetado',
      subItems: [
        { id: 'ETQ-1', title: 'Preparación', desc: 'Selección y verificación ' },
        { id: 'ETQ-2', title: 'Aplicación de etiquetas', desc: 'Colocación de etiquetas' },
        { id: 'ETQ-3', title: 'Registro de datos', desc: 'Captura de información del' },
        { id: 'ETQ-4', title: 'Verificación de calidad', desc: 'Inspección visual y lectura' },
      ]
    },
    {
      id: 6,
      title: 'Fin del Proceso — Cerrado y Sellado',
      shortDesc: 'Se verifica que toda la mercancía esté correctamente identificada y etiquetada, quedando lista para su almacenamiento.',
      image: 'https://images.pexels.com/photos/61180/pexels-photo-61180.jpeg?auto=compress&cs=tinysrgb&w=600',
      imageAlt: 'Contenedor cerrado con sello de seguridad',
      icon: '🔒',
      subTitle: 'Procedimiento de cierre',
      subItems: [
        { id: 'CIE-1', title: 'Cierre de puertas', desc: 'Cierre hermético ' },
        { id: 'CIE-2', title: 'Colocación del sello', desc: 'Instalación' },
        { id: 'CIE-3', title: 'Registro del sello', desc: 'Anotación del número' },
        { id: 'CIE-4', title: 'Evidencia fotográfica', desc: 'Toma de fotografías' },
     ]
    },
    {
      id: 7,
      title: 'Colocación del contenedor en camión y espera de salida',
      shortDesc: 'Se consolida la mercancía en el contenedor, posteriormente se carga en el camión quedando listo para salir a ruta.',
      image: 'https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=600',
      imageAlt: 'Contenedor montado en camión listo para salida',
      icon: '🚛',
      subTitle: 'Proceso de despacho',
      subItems: [
        { id: 'DES-1', title: 'Montaje', desc: 'Carga del contenedor' },
        { id: 'DES-2', title: 'Aseguramiento', desc: 'Fijación del contenedor' },
        { id: 'DES-3', title: 'Asignación de ruta', desc: 'Registro de la ruta asignada' },
        { id: 'DES-4', title: 'Espera en patio', desc: 'Permanencia del camión' },
      ]
    }
  ]
};
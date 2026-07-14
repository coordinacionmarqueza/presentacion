// ============================================================
// Contenido del Manual Interno — Marqueza
// Edita textos, pasos y fechas aquí sin tocar los componentes.
// ============================================================

export const sections = [
  {
    id: 'inicio',
    type: 'hero',
    nav: 'Inicio',
    brand: 'MARQUEZA',
    title: 'Manual Interno',
    subtitle: 'Políticas, procedimientos y pagos del estudio',
    badge: 'Uso interno · Confidencial',
    cue: 'Desliza para comenzar',
  },
  {
    id: 'domingos',
    type: 'policy',
    nav: 'Domingos',
    chapter: '01',
    eyebrow: 'Políticas del estudio',
    titleTop: 'La importancia de',
    titleMain: 'trabajar domingos',
    highlight: {
      value: '30–50%',
      label: 'productividad adicional los fines de semana frente a los días de semana',
    },
    items: [
      { icon: 'calendar', text: 'Trabajaremos **2 domingos** cada mes.' },
      { icon: 'rest', text: 'Tienes un **día de descanso** a la semana.' },
      {
        icon: 'alert',
        text: 'Si adicional a eso faltas un domingo, la sanción equivale al **doble** de un día regular.',
      },
      { icon: 'star', text: 'Aplica también para **días festivos**.' },
    ],
  },
  {
    id: 'reservas',
    type: 'policy',
    nav: 'Reservas',
    chapter: '02',
    eyebrow: 'Políticas del estudio',
    titleTop: 'Aprovechamiento de las',
    titleMain: 'instalaciones',
    items: [
      {
        icon: 'key',
        text: 'Trabajaremos con **reservas de habitaciones** para concursos, horas extra y demás necesidades.',
      },
      {
        icon: 'clock',
        text: 'Para extenderte, hacer horas adicionales o venir en jornada contraria, solicita **reserva** con horario específico, solo para transmitir.',
      },
      {
        icon: 'team',
        text: 'Sé consciente de las necesidades de tus compañeras y del **orden de todos**.',
      },
    ],
    footnote:
      'Con la finalidad de aprovechar nuestros espacios al máximo y ser eficientes y equitativos con todo el equipo.',
  },
  {
    id: 'aseo',
    type: 'policy',
    nav: 'Aseo',
    chapter: '03',
    eyebrow: 'Políticas del estudio',
    titleTop: 'La importancia del',
    titleMain: 'aseo',
    items: [
      {
        icon: 'sparkle',
        text: 'Compartir espacio nos exige ser **meticulosos, cuidadosos y organizados**; con orden, todos salimos beneficiados.',
      },
      {
        icon: 'health',
        text: 'Se trata de cuidar **tu salud** y los **enseres** del estudio.',
      },
      {
        icon: 'room',
        text: 'Haz el **aseo adecuado**: como recibes la habitación, así debes entregarla.',
      },
      {
        icon: 'check',
        text: 'Solicita al personal administrativo que te **revisen al final de cada jornada**.',
      },
    ],
    tags: ['Barrido', 'Trapeado', 'Sin basuras', 'Sin manchas'],
  },
  {
    id: 'retencion',
    type: 'chapter',
    nav: 'Retención',
    chapter: '04',
    eyebrow: 'Lo que debes saber sobre tus pagos',
    title: 'Retención en la fuente',
  },
  {
    id: 'retencion-que-es',
    type: 'policy',
    hideInNav: true,
    parent: 'retencion',
    eyebrow: 'Retención en la fuente',
    titleMain: '¿Qué es?',
    items: [
      {
        icon: 'coin',
        text: 'Es un mecanismo para **recaudar el impuesto de renta por anticipado**, poco a poco en cada pago, en lugar de pagarlo todo al final del año.',
      },
      {
        icon: 'percent',
        text: 'Antes de pagarte, el estudio **retiene un porcentaje** de tu pago y lo entrega directamente al Estado.',
      },
      {
        icon: 'shield',
        text: 'Ese dinero **no se pierde**: queda a tu favor y se descuenta del impuesto de renta que declares cada año.',
      },
    ],
    footnote:
      'En palabras simples: es un anticipo de un impuesto que ya te corresponde, no un cobro adicional.',
  },
  {
    id: 'retencion-quien',
    type: 'policy',
    hideInNav: true,
    parent: 'retencion',
    eyebrow: 'Retención en la fuente',
    titleMain: '¿Quién la regula?',
    items: [
      {
        icon: 'gov',
        text: 'La **DIAN** — Dirección de Impuestos y Aduanas Nacionales — regula la retención en la fuente en Colombia.',
      },
      {
        icon: 'doc',
        text: 'Define las **tarifas**, las **bases** y los **conceptos** sujetos a retención.',
      },
      {
        icon: 'handshake',
        text: 'El estudio actúa como **agente retenedor**: aplica, declara y paga la retención directamente a la DIAN en tu nombre.',
      },
    ],
    footnote:
      'Las tarifas y bases pueden variar según el concepto y la normativa vigente. Para tu caso específico, consulta con tu contador o la página oficial de la DIAN.',
  },
  {
    id: 'retencion-como',
    type: 'steps',
    hideInNav: true,
    parent: 'retencion',
    eyebrow: 'Retención en la fuente',
    titleMain: '¿Cómo funciona?',
    steps: [
      'Generas un **ingreso** por tu actividad en el estudio.',
      'El estudio **calcula el % de retención** según el concepto y la base gravable.',
      'Recibes el **valor neto**: tu ingreso menos la retención.',
      'El estudio **declara y paga** ese valor retenido a la DIAN.',
      'Al declarar tu renta, ese valor ya pagado se **descuenta** del impuesto que te corresponda.',
    ],
  },
  {
    id: 'retencion-ejemplo',
    type: 'example',
    hideInNav: true,
    parent: 'retencion',
    eyebrow: 'Retención en la fuente',
    titleMain: 'Ejemplo práctico',
    bruto: { label: 'Ingreso bruto', value: 1000000, caption: 'por tu actividad' },
    retencion: { label: 'Retención', value: 40000, caption: 'tarifa de ejemplo: 4%' },
    neto: { label: 'Pago neto', value: 960000, caption: 'lo que recibes' },
    note: 'Los $40.000 retenidos no se pierden: quedan a tu favor para tu declaración de renta.',
    disclaimer:
      '*Cifras y porcentaje son solo un ejemplo ilustrativo. La tarifa real depende del concepto y la normativa vigente — consulta con tu contador.',
  },
  {
    id: 'cronograma',
    type: 'chapter',
    nav: 'Pagos',
    chapter: '05',
    eyebrow: 'Fechas que debes tener en cuenta',
    title: 'Cronograma de pagos',
  },
  {
    id: 'cronograma-quincenas',
    type: 'schedule',
    hideInNav: true,
    parent: 'cronograma',
    eyebrow: 'Pagos quincenales',
    titleMain: 'Dos fechas fijas al mes',
    periods: [
      {
        name: 'Periodo 1',
        range: 'Del día 1 al día 15',
        payDay: '21',
        payLabel: 'de cada mes',
      },
      {
        name: 'Periodo 2',
        range: 'Del día 16 al fin de mes',
        payDay: '7',
        payLabel: 'del mes siguiente',
      },
    ],
    footnote: 'Recuerda guardar tus comprobantes.',
  },
  {
    id: 'gracias',
    type: 'outro',
    nav: 'Cierre',
    title: 'Gracias',
    text: 'Ante cualquier duda sobre estas políticas, contacta a administración.',
    badge: 'Marqueza · Documento interno',
  },
]

export const navItems = sections.filter((s) => !s.hideInNav)

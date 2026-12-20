export interface Faq {
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    question: '¿El jugador necesita bajarse una app o crearse una cuenta?',
    answer:
      'No. Entra desde el link de tu club, elige el turno y deja su nombre y su WhatsApp. Nada más.',
  },
  {
    question: '¿Cómo cobro la seña?',
    answer:
      'Por transferencia, a tu alias. El jugador ve cuánto tiene que señar antes de reservar y después te manda el comprobante por WhatsApp con el mensaje ya armado. Vos confirmás la seña desde el panel.',
  },
  {
    question: '¿Qué pasa si no confirmo la seña?',
    answer:
      'A los 30 minutos la reserva vence sola y el horario vuelve a quedar libre para otro jugador.',
  },
  {
    question: '¿Y si en alguna cancha no quiero cobrar seña?',
    answer: 'Ponés la seña en $0 y el turno queda confirmado al instante.',
  },
  {
    question: '¿Puedo tener pádel y fútbol con horarios distintos?',
    answer:
      'Sí. Cada cancha tiene su precio, su seña, su horario y su duración de turno. Por ejemplo, pádel de 90 minutos y fútbol de 60 en el mismo complejo.',
  },
  {
    question: '¿Puedo cargar turnos fijos o bloquear horarios?',
    answer:
      'Sí. Los turnos fijos semanales se cargan una vez. También podés bloquear horarios puntuales para un torneo o mantenimiento.',
  },
  {
    question: '¿Se puede reservar dos veces el mismo turno?',
    answer: 'No. Si dos personas van por el mismo horario, solo una lo consigue.',
  },
  {
    question: '¿Cuánto tarda en estar funcionando?',
    answer:
      'Unos 5 minutos. Yo te doy de alta, cargás tus canchas con su precio, seña y horario, y ya tenés tu link para pasarle a tus clientes.',
  },
  {
    question: '¿Puedo probarlo antes?',
    answer: 'Sí, tenés 14 días de prueba gratis. Escribime por WhatsApp y lo dejamos andando.',
  },
]

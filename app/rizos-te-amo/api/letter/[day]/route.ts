import { NextResponse } from 'next/server'

const letters = [
  { title: 'Dibujarnos con los ojos del amor', emoji: '🎨', body: 'Hoy quiero que nos hagamos un retrato el uno al otro sin enseñárnoslo hasta terminar. No importa lo bien que dibujemos: lo importante será disfrutar del momento, reírnos juntos y guardar un recuerdo muy nuestro.' },
  { title: 'Palabras que abrazan', emoji: '💌', body: 'Hoy quiero que nos escribamos una carta de amor, diciéndonos todas esas cosas bonitas que a veces olvidamos decirnos. No hay regalo más bonito que saber lo que guardamos en el corazón.' },
  { title: 'Nuestra noche de película', emoji: '🍫', body: 'Chocolate caliente, una película, una manta y tú a mi lado. No necesito nada más para que mi noche sea perfecta.' },
  { title: 'Un ratito de mimos', emoji: '💆', body: 'Hoy tienes un vale por un masaje de 20 minutos, hecho con todo mi amor. Tú solo tienes que ponerte cómoda y dejarte cuidar.' },
  { title: 'Volver a nuestros comienzos', emoji: '📸', body: 'Vamos a recrear nuestra primera foto juntos y comprobar cuánto ha cambiado todo desde entonces. Aunque hay algo que sigue igual: lo feliz que me haces.' },
  { title: 'Amor entre fogones', emoji: '🍕', body: 'Hoy toca preparar pizzas caseras juntos. El ingrediente secreto será nuestro amor (y quizá un poquito de queso de más).' },
  { title: 'Diez razones para quererte', emoji: '❤️', body: 'Vamos a escribir diez cosas que nos encantan el uno del otro y después compartirlas. Yo podría escribir muchas más, pero empecemos por diez.' },
  { title: 'Bajo las luces de Navidad', emoji: '✨', body: 'Pasearemos juntos viendo las luces navideñas, cogidos de la mano y disfrutando de la magia de diciembre. Mi luz favorita, de todas formas, eres tú.' },
  { title: 'Una sorpresa para ti', emoji: '🎁', body: 'Hoy te espera un pequeño regalo que he elegido especialmente para ti. Ojalá te recuerde cuánto pienso en ti, incluso en los detalles más pequeños.' },
  { title: 'La banda sonora de nuestro amor', emoji: '🎶', body: 'Crearemos una playlist con canciones que nos recuerden a nosotros y a nuestra historia. Quiero que cada canción nos lleve de vuelta a un momento bonito.' },
  { title: 'Buenos días, mi amor', emoji: '🥐', body: 'Hoy disfrutaremos de un desayuno en la cama, sin prisas y con muchos mimos. Despertarme contigo ya es mi manera favorita de empezar el día.' },
  { title: 'Que gane el mejor', emoji: '🎲', body: 'Una noche de juegos de mesa, picoteo, risas y un poquito de competitividad. Eso sí: si ganas, te dejaré presumir solo un poquito.' },
  { title: 'Una noche para los cinco sentidos', emoji: '💋', body: 'Hoy vamos a disfrutar de una experiencia diferente: sabores, aromas, música, caricias y sorpresas. Una noche para dejarnos llevar y conectar de una manera especial, solo tú y yo.' },
  { title: 'Una Navidad muy dulce', emoji: '🍪', body: 'Prepararemos galletas navideñas juntos. Prometo intentar no comerme toda la masa antes de hornearla… aunque no prometo nada.' },
  { title: 'Nuestro pequeño refugio', emoji: '🛁', body: 'Una noche de spa en casa, velas, música relajante y tiempo para cuidarnos mutuamente. Hoy el único plan es que estemos bien, juntos.' },
  { title: 'Solo tú y yo', emoji: '🫶', body: 'Hoy dejaremos los móviles a un lado. Quiero regalarte toda mi atención y disfrutar de estar contigo, sin distracciones y sin mirar el reloj.' },
  { title: 'Nuestro próximo destino', emoji: '✈️', body: 'Soñaremos juntos con nuestro próximo viaje, buscando lugares y aventuras que nos gustaría vivir. Cualquier destino es especial si voy contigo.' },
  { title: 'Una noche solo nuestra', emoji: '🔥', body: 'Una noche de intimidad, complicidad, cariño y sorpresas. El resto queda entre nosotros.' },
  { title: 'El reto de los 10 euros', emoji: '🛍️', body: 'Cada uno tendrá 10 euros para sorprender al otro con algo de comer, beber o un pequeño detalle. Después disfrutaremos juntos de nuestras elecciones.' },
  { title: 'Como si fuera la primera vez', emoji: '🧸', body: 'Vamos a recrear nuestra primera cita y recordar cómo empezó esta historia tan bonita. Aquel día no sabía que encontraría a alguien tan especial.' },
  { title: 'Las olimpiadas del amor', emoji: '🏆', body: 'Competiremos en pequeños retos divertidos: adivinar canciones, preguntas sobre nuestra relación, pruebas a ciegas y muchas risas. El ganador podrá elegir su premio.' },
  { title: 'Nuestro baile de Navidad', emoji: '💃', body: 'Pondremos una canción romántica y bailaremos juntos en el salón, como si el mundo entero desapareciera. En ese instante, para mí solo existiremos tú y yo.' },
  { title: 'Un futuro contigo', emoji: '🌟', body: 'Escribiremos nuestros deseos, sueños y planes como pareja para 2027. Guardaremos el papel para leerlo las próximas Navidades y ver todo lo que hemos vivido.' },
  { title: 'Mi mejor regalo eres tú', emoji: '🎄', body: 'Hoy te espera un regalo especial y una última carta. Gracias por compartir estos 24 días conmigo, por todas las risas, los abrazos y los recuerdos. De todos los regalos que podría recibir esta Navidad, tenerte a mi lado siempre será mi favorito. Te quiero, Yolanda.\n\nCon amor, Sergio.' },
]

function madridDay() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date())
  return Object.fromEntries(parts.filter((part) => part.type !== 'literal').map(({ type, value }) => [type, Number(value)])) as { year: number; month: number; day: number }
}

export async function GET(_request: Request, { params }: { params: Promise<{ day: string }> }) {
  const { day: rawDay } = await params
  const day = Number(rawDay)
  const today = madridDay()
  if (!Number.isInteger(day) || day < 1 || day > 24) return NextResponse.json({ error: 'Carta no encontrada' }, { status: 404, headers: { 'Cache-Control': 'no-store' } })
  if (today.year < 2026 || (today.year === 2026 && (today.month < 12 || (today.month === 12 && day > today.day)))) {
    return NextResponse.json({ error: 'Esta sorpresa todavía está cerrada.' }, { status: 403, headers: { 'Cache-Control': 'no-store' } })
  }
  return NextResponse.json({ day, ...letters[day - 1] }, { headers: { 'Cache-Control': 'no-store, private' } })
}

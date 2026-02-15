export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Eventos", href: "/eventos" },
  { label: "Recursos", href: "/recursos" },
  { label: "Actualidad", href: "/blog" },
  { label: "Decanatos", href: "/decanatos" },
  { label: "Contacto", href: "/contacto" },
]

export const EVENTS = [
  {
    id: "1",
    title: "Retiro de Cuaresma 2026",
    date: "14-16 Mar 2026",
    location: "Casa de Retiros San Jose, Toluca",
    description:
      "Un fin de semana de reflexion, oracion y encuentro comunitario para prepararnos espiritualmente en este tiempo de Cuaresma.",
    image: "/images/event-1.jpg",
    category: "Retiro",
  },
  {
    id: "2",
    title: "Encuentro Arquidiocesano de Jovenes",
    date: "5 Abr 2026",
    location: "Catedral de Toluca",
    description:
      "Gran encuentro de jovenes de toda la Arquidiocesis. Musica, testimonios, talleres y celebracion eucaristica.",
    image: "/images/event-2.jpg",
    category: "Encuentro",
  },
  {
    id: "3",
    title: "Taller de Liderazgo Juvenil",
    date: "20 Abr 2026",
    location: "Centro Pastoral, Toluca",
    description:
      "Formacion practica para lideres juveniles parroquiales. Herramientas de organizacion, comunicacion y acompanamiento.",
    image: "/images/event-3.jpg",
    category: "Formacion",
  },
  {
    id: "4",
    title: "Jornada Mundial de la Juventud - Preparacion",
    date: "10 May 2026",
    location: "Seminario de Toluca",
    description:
      "Sesion de preparacion espiritual y logistica para los peregrinos que asistiran a la proxima JMJ.",
    image: "/images/event-4.jpg",
    category: "JMJ",
  },
  {
    id: "5",
    title: "Vigilia de Pentecostes",
    date: "23 May 2026",
    location: "Parroquia San Jose, Toluca",
    description:
      "Noche de adoracion, alabanza y oracion comunitaria para celebrar la venida del Espiritu Santo.",
    image: "/images/event-2.jpg",
    category: "Celebracion",
  },
]

export const BLOG_POSTS = [
  {
    id: "1",
    title: "El camino de la fe en tiempos modernos",
    excerpt:
      "Reflexion sobre como vivir la fe de manera autentica en un mundo cada vez mas digital y acelerado.",
    author: "P. Miguel Angel",
    date: "8 Feb 2026",
    category: "Reflexion",
    image: "/images/blog-1.jpg",
    content:
      "La vida contemporanea nos presenta desafios unicos para la vivencia de la fe. En un mundo donde la inmediatez y la superficialidad parecen dominar, los jovenes estan llamados a ser testimonio de una fe profunda y transformadora. No se trata de rechazar la modernidad, sino de integrar nuestra espiritualidad en cada aspecto de nuestra vida cotidiana. La oracion, la comunidad y el servicio siguen siendo los pilares fundamentales que nos sostienen en este camino.",
  },
  {
    id: "2",
    title: "Comunidad y servicio: la mision de los jovenes",
    excerpt:
      "Como construir comunidades juveniles solidas que impacten positivamente en la sociedad.",
    author: "Hna. Laura Diaz",
    date: "1 Feb 2026",
    category: "Pastoral",
    image: "/images/blog-2.jpg",
    content:
      "La pastoral juvenil no es solo un programa de actividades, es un estilo de vida. Cuando los jovenes se organizan en comunidad, su capacidad de transformacion social es extraordinaria. En Toluca, hemos visto como pequenos grupos de jovenes pueden generar cambios significativos en sus parroquias y barrios. La clave esta en el acompanamiento cercano, la formacion continua y la apertura al Espiritu Santo.",
  },
  {
    id: "3",
    title: "Musica y liturgia: expresion juvenil de adoracion",
    excerpt:
      "El papel de la musica en la vida espiritual de los adolescentes y jovenes de nuestra arquidiocesis.",
    author: "Carlos Hernandez",
    date: "25 Ene 2026",
    category: "Liturgia",
    image: "/images/blog-3.jpg",
    content:
      "La musica es un lenguaje universal que conecta el corazon con lo divino. Para los jovenes, cantar y tocar instrumentos en la liturgia no es solo un servicio, es una forma privilegiada de oracion. Los ministerios de musica juvenil en nuestra arquidiocesis estan creciendo y renovando la vida liturgica de muchas parroquias.",
  },
  {
    id: "4",
    title: "Voluntariado juvenil: transformar el mundo desde la accion",
    excerpt:
      "Experiencias y testimonios de jovenes que han descubierto su vocacion a traves del servicio comunitario.",
    author: "Ana Sofia Ramos",
    date: "18 Ene 2026",
    category: "Testimonio",
    image: "/images/blog-1.jpg",
    content:
      "El voluntariado es una de las formas mas concretas en que los jovenes pueden vivir el Evangelio. En nuestra arquidiocesis, decenas de jovenes dedican su tiempo libre a visitar enfermos, acompanar a personas de la tercera edad y organizar jornadas de limpieza en sus comunidades. Estas experiencias no solo benefician a quienes reciben la ayuda, sino que transforman profundamente a quienes sirven. Como dijo el Papa Francisco: los jovenes no son el futuro, son el ahora de Dios.",
  },
]

export const RESOURCES = [
  {
    id: "1",
    title: "Guia para Asesores de Pastoral Juvenil",
    type: "PDF",
    description: "Manual completo para asesores y coordinadores de grupos juveniles parroquiales.",
    icon: "file-text",
  },
  {
    id: "2",
    title: "Canciones para la Liturgia Juvenil",
    type: "Audio",
    description: "Coleccion de cantos y melodias para animacion liturgica en encuentros juveniles.",
    icon: "music",
  },
  {
    id: "3",
    title: "Dinamicas de Integracion",
    type: "PDF",
    description: "Mas de 50 dinamicas grupales para romper el hielo y fortalecer la comunidad.",
    icon: "users",
  },
  {
    id: "4",
    title: "Lectio Divina para Jovenes",
    type: "PDF",
    description: "Guia paso a paso para la lectura orante de la Palabra de Dios adaptada a jovenes.",
    icon: "book-open",
  },
  {
    id: "5",
    title: "Temas de Formacion: Identidad Cristiana",
    type: "Video",
    description: "Serie de videos formativos sobre la identidad del joven cristiano en el mundo actual.",
    icon: "video",
  },
  {
    id: "6",
    title: "Oraciones para Cada Dia",
    type: "PDF",
    description: "Recopilacion de oraciones breves para iniciar y cerrar reuniones y encuentros.",
    icon: "heart",
  },
]

export const DECANATOS = [
  {
    name: "Decanato Centro",
    parishes: ["Catedral", "San Jose", "Sagrado Corazon", "Santa Maria"],
    coordinator: "P. Juan Carlos Rojas",
    phone: "+52 722 123 4567",
  },
  {
    name: "Decanato Norte",
    parishes: ["San Antonio", "Guadalupe", "San Francisco", "Cristo Rey"],
    coordinator: "P. Eduardo Martinez",
    phone: "+52 722 234 5678",
  },
  {
    name: "Decanato Sur",
    parishes: ["San Miguel", "Santa Teresa", "San Pedro", "La Merced"],
    coordinator: "P. Roberto Sanchez",
    phone: "+52 722 345 6789",
  },
  {
    name: "Decanato Oriente",
    parishes: ["Santo Domingo", "San Rafael", "La Purisima", "San Mateo"],
    coordinator: "P. Alfonso Rivera",
    phone: "+52 722 456 7890",
  },
  {
    name: "Decanato Poniente",
    parishes: ["San Juan Bautista", "Santa Ana", "San Buenaventura", "Espiritu Santo"],
    coordinator: "P. Fernando Lopez",
    phone: "+52 722 567 8901",
  },
]

export const PRODUCTS = [
  {
    id: "1",
    name: "Playera PAJ 2026",
    price: 250,
    image: "/images/product-1.jpg",
    category: "Ropa",
    description: "Playera oficial de la Pastoral de Adolescentes y Jovenes. Algodon 100%, disponible en varias tallas.",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "2",
    name: "Biblia Juvenil Ilustrada",
    price: 380,
    image: "/images/product-2.jpg",
    category: "Libros",
    description: "Edicion especial de la Biblia con ilustraciones y reflexiones para jovenes.",
    sizes: [],
  },
  {
    id: "3",
    name: "Rosario Artesanal",
    price: 120,
    image: "/images/product-3.jpg",
    category: "Articulos",
    description: "Rosario elaborado artesanalmente con cuentas de madera y cruz metalica.",
    sizes: [],
  },
  {
    id: "4",
    name: "Hoodie PAJ Toluca",
    price: 450,
    image: "/images/product-4.jpg",
    category: "Ropa",
    description: "Sudadera con capucha, diseno exclusivo PAJ Toluca. Tela franela, muy comoda.",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "5",
    name: "Diario de Oracion",
    price: 180,
    image: "/images/product-5.jpg",
    category: "Libros",
    description: "Diario guiado para la oracion diaria con espacio para reflexiones personales.",
    sizes: [],
  },
  {
    id: "6",
    name: "Pulsera de la Fe",
    price: 85,
    image: "/images/product-6.jpg",
    category: "Articulos",
    description: "Pulsera tejida a mano con simbolos cristianos. Varios colores disponibles.",
    sizes: [],
  },
]

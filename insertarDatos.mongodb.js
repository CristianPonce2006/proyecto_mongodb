//20 registros para estudiantes

use('bibliotecaProyecto');
db.estudiantes.insertMany([
  {
    carnet: "2026001",
    nombreCompleto: "Ana López",
    telefonos: ["7777-1234", "7321-3210"],
    correoElectronico: "ana.lopez@ejemplo.com",
    estado: "Activo",
    carrera: {
      nombreCarrera: "Ingeniería en Sistemas",
      descripcion: "Carrera enfocada en desarrollo de software y redes"
    }
  },
  {
    carnet: "2026002",
    nombreCompleto: "Carlos Martínez",
    telefonos: ["7777-5678", "7321-4210"],
    correoElectronico: "carlos.martinez@ejemplo.com",
    estado: "Activo",
    carrera: {
      nombreCarrera: "Administración de Empresas",
      descripcion: "Gestión de recursos humanos y financieros"
    }
  },
  {
    carnet: "2026003",
    nombreCompleto: "María González",
    telefonos: ["7777-9012", "7321-5212"],
    correoElectronico: "maria.gonzalez@ejemplo.com",
    estado: "Suspendido",
    carrera: {
      nombreCarrera: "Contaduría Pública",
      descripcion: "Formación en auditoría y finanzas"
    }
  },
  {
    carnet: "2026004",
    nombreCompleto: "José Ramírez",
    telefonos: ["7777-3456"],
    correoElectronico: "jose.ramirez@ejemplo.com",
    estado: "Activo",
    carrera: {
      nombreCarrera: "Ingeniería Civil",
      descripcion: "Diseño y construcción de infraestructura"
    }
  },
  {
    carnet: "2026005",
    nombreCompleto: "Lucía Hernández",
    telefonos: ["7777-7890"],
    correoElectronico: "lucia.hernandez@ejemplo.com",
    estado: "Egresado",
    carrera: {
      nombreCarrera: "Medicina",
      descripcion: "Formación en ciencias de la salud"
    }
  },
  {
    carnet: "2026006",
    nombreCompleto: "Miguel Torres",
    telefonos: ["7777-1122", "7321-6211"],
    correoElectronico: "miguel.torres@ejemplo.com",
    estado: "Activo",
    carrera: {
      nombreCarrera: "Derecho",
      descripcion: "Estudios en legislación y justicia"
    }
  },
  {
    carnet: "2026007",
    nombreCompleto: "Sofía Morales",
    telefonos: ["7777-3344", "7321-9219"],
    correoElectronico: "sofia.morales@ejemplo.com",
    estado: "Activo",
    carrera: {
      nombreCarrera: "Arquitectura",
      descripcion: "Diseño de espacios habitables y urbanos"
    }
  },
  {
    carnet: "2026008",
    nombreCompleto: "Andrés Castillo",
    telefonos: ["7777-5566", "7321-3311"],
    correoElectronico: "andres.castillo@ejemplo.com",
    estado: "Retirado",
    carrera: {
      nombreCarrera: "Ingeniería Eléctrica",
      descripcion: "Sistemas de energía y circuitos"
    }
  },
  {
    carnet: "2026009",
    nombreCompleto: "Valeria Cruz",
    telefonos: ["7777-7788"],
    correoElectronico: "valeria.cruz@ejemplo.com",
    estado: "Activo",
    carrera: {
      nombreCarrera: "Psicología",
      descripcion: "Estudio del comportamiento humano"
    }
  },
  {
    carnet: "2026010",
    nombreCompleto: "Fernando Díaz",
    telefonos: ["7777-9900"],
    correoElectronico: "fernando.diaz@ejemplo.com",
    estado: "Suspendido",
    carrera: {
      nombreCarrera: "Ingeniería Industrial",
      descripcion: "Optimización de procesos productivos"
    }
  },
  {
    carnet: "2026011",
    nombreCompleto: "Gabriela Flores",
    telefonos: ["7777-2233"],
    correoElectronico: "gabriela.flores@ejemplo.com",
    estado: "Activo",
    carrera: {
      nombreCarrera: "Educación",
      descripcion: "Formación pedagógica y didáctica"
    }
  },
  {
    carnet: "2026012",
    nombreCompleto: "Ricardo Herrera",
    telefonos: ["7777-4455"],
    correoElectronico: "ricardo.herrera@ejemplo.com",
    estado: "Activo",
    carrera: {
      nombreCarrera: "Ingeniería Mecánica",
      descripcion: "Diseño y mantenimiento de maquinaria"
    }
  },
  {
    carnet: "2026013",
    nombreCompleto: "Isabel Mendoza",
    telefonos: ["7777-6677"],
    correoElectronico: "isabel.mendoza@ejemplo.com",
    estado: "Egresado",
    carrera: {
      nombreCarrera: "Trabajo Social",
      descripcion: "Intervención comunitaria y bienestar social"
    }
  },
  {
    carnet: "2026014",
    nombreCompleto: "Diego Navarro",
    telefonos: ["7777-8899"],
    correoElectronico: "diego.navarro@ejemplo.com",
    estado: "Activo",
    carrera: {
      nombreCarrera: "Ingeniería Química",
      descripcion: "Procesos industriales y químicos"
    }
  },
  {
    carnet: "2026015",
    nombreCompleto: "Paola Ortiz",
    telefonos: ["7777-1010"],
    correoElectronico: "paola.ortiz@ejemplo.com",
    estado: "Activo",
    carrera: {
      nombreCarrera: "Comunicación Social",
      descripcion: "Medios de comunicación y periodismo"
    }
  },
  {
    carnet: "2026016",
    nombreCompleto: "Javier Pérez",
    telefonos: ["7777-1212"],
    correoElectronico: "javier.perez@ejemplo.com",
    estado: "Suspendido",
    carrera: {
      nombreCarrera: "Ingeniería Agronómica",
      descripcion: "Producción agrícola y recursos naturales"
    }
  },
  {
    carnet: "2026017",
    nombreCompleto: "Camila Reyes",
    telefonos: ["7777-1414"],
    correoElectronico: "camila.reyes@ejemplo.com",
    estado: "Activo",
    carrera: {
      nombreCarrera: "Enfermería",
      descripcion: "Atención y cuidado de pacientes"
    }
  },
  {
    carnet: "2026018",
    nombreCompleto: "Sebastián Rivas",
    telefonos: ["7777-1616"],
    correoElectronico: "sebastian.rivas@ejemplo.com",
    estado: "Activo",
    carrera: {
      nombreCarrera: "Ingeniería en Computación",
      descripcion: "Desarrollo de software y hardware"
    }
  },
  {
    carnet: "2026019",
    nombreCompleto: "Natalia Sánchez",
    telefonos: ["7777-1818"],
    correoElectronico: "natalia.sanchez@ejemplo.com",
    estado: "Retirado",
    carrera: {
      nombreCarrera: "Diseño Gráfico",
      descripcion: "Creación visual y multimedia"
    }
  },
  {
    carnet: "2026020",
    nombreCompleto: "Oscar Vega",
    telefonos: ["7777-2020"],
    correoElectronico: "oscar.vega@ejemplo.com",
    estado: "Activo",
    carrera: {
      nombreCarrera: "Ingeniería Electrónica",
      descripcion: "Sistemas digitales y telecomunicaciones"
    }
  }
])


//roles 
use('bibliotecaProyecto');

db.roles.insertMany([
  {
    nombreRol: "Administrador",
    descripcion: "Acceso completo al sistema, gestión de usuarios, roles y configuración",
    activo: true,
    fechaCreacion: ISODate("2026-06-20T21:00:00Z")
  },
  {
    nombreRol: "Bibliotecario",
    descripcion: "Gestiona préstamos, devoluciones y control de inventario de libros",
    activo: true,
    fechaCreacion: ISODate("2026-06-20T21:00:00Z")
  },
  {
    nombreRol: "Estudiante",
    descripcion: "Acceso limitado para consultar libros y realizar préstamos",
    activo: true,
    fechaCreacion: ISODate("2026-06-20T21:00:00Z")
  },
  {
    nombreRol: "Supervisor",
    descripcion: "Monitorea la actividad de préstamos y reportes de la biblioteca",
    activo: true,
    fechaCreacion: ISODate("2026-06-20T21:00:00Z")
  }
])

//usuarios

use('bibliotecaProyecto');
db.usuarios.insertMany([
  {
    username: "ana.estudiante",
    passwordHash: "$2b$10$CwTycUXWue0Thq9StjUM0uJ8vQeFhYzQhF7uKkV7u1rjXzjYwYzZ", // estudiante123
    rol: "Estudiante",
    activo: true,
    carnetEstudiante: "2026001",
    fechaCreacion: ISODate("2026-06-20T21:10:00Z"),
    ultimoAcceso: null
  },
  {
    username: "carlos.estudiante",
    passwordHash: "$2b$10$CwTycUXWue0Thq9StjUM0uJ8vQeFhYzQhF7uKkV7u1rjXzjYwYzZ", // estudiante123
    rol: "Estudiante",
    activo: true,
    carnetEstudiante: "2026002",
    fechaCreacion: ISODate("2026-06-20T21:10:00Z"),
    ultimoAcceso: null
  },
  {
    username: "admin",
    passwordHash: "$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36uY4ZkQhF7uKkV7u1rjXz", // admin123
    rol: "Administrador",
    activo: true,
    carnetEstudiante: null,
    fechaCreacion: ISODate("2026-06-20T21:10:00Z"),
    ultimoAcceso: null
  },
  {
    username: "supervisor",
    passwordHash: "$2b$10$9vQeFhYzQhF7uKkV7u1rjXzjYwYzZk6QhF7uKkV7u1rjXzjYwYzZ", // super123
    rol: "Supervisor",
    activo: true,
    carnetEstudiante: null,
    fechaCreacion: ISODate("2026-06-20T21:10:00Z"),
    ultimoAcceso: null
  },
  {
    username: "bibliotecario",
    passwordHash: "$2b$10$7QfVQeWkYQh3X9Zk6QhF7uKkV7u1rjXzjYwYzZkQhF7uKkV7u1rj", // bibliotecario123
    rol: "Bibliotecario",
    activo: true,
    carnetEstudiante: null,
    fechaCreacion: ISODate("2026-06-20T21:10:00Z"),
    ultimoAcceso: null
  }
])

//4 categorías
use('bibliotecaProyecto');

db.categorias.insertMany([
  {
    codigo: "CAT001",
    nombreCategoria: "Ciencias",
    descripcion: "Libros de ciencias naturales, exactas y aplicadas",
    fechaCreacion: ISODate("2026-06-20T21:12:00Z")
  },
  {
    codigo: "CAT002",
    nombreCategoria: "Literatura",
    descripcion: "Obras literarias, novelas, poesía y teatro",
    fechaCreacion: ISODate("2026-06-20T21:12:00Z")
  },
  {
    codigo: "CAT003",
    nombreCategoria: "Historia",
    descripcion: "Libros sobre historia universal, regional y local",
    fechaCreacion: ISODate("2026-06-20T21:12:00Z")
  },
  {
    codigo: "CAT004",
    nombreCategoria: "Tecnología",
    descripcion: "Libros sobre informática, ingeniería y avances tecnológicos",
    fechaCreacion: ISODate("2026-06-20T21:12:00Z")
  }
])

//5 libros con una categoría diferente

use('bibliotecaProyecto');

db.libros.insertMany([
  {
    codigoLibro: "LB001",
    titulo: "Breves respuestas a las grandes preguntas",
    autores:  ["Stephen Hawking"],
    editorial: "Crítica",
    anioPublicacion: 2018,
    estado: "Disponible",
    codigoCategoria: "CAT001", // Ciencias
    stock: 5
  },
  {
    codigoLibro: "LB002",
    titulo: "Cien años de soledad",
    autores:  ["Gabriel García Márquez"],
    editorial: "Editorial Sudamericana",
    anioPublicacion: 1967,
    estado: "Disponible",
    codigoCategoria: "CAT002", // Literatura
    stock: 3
  },
  {
    codigoLibro: "LB003",
    titulo: "Historia del tiempo",
    autores:  ["Stephen Hawking"],
    editorial: "Bantam Books",
    anioPublicacion: 1988,
    estado: "Disponible",
    codigoCategoria: "CAT003", // Historia
    stock: 4
  },
  {
    codigoLibro: "LB004",
    titulo: "Clean Code: A Handbook of Agile Software Craftsmanship",
    autores:  ["Robert C. Martin"],
    editorial: "Prentice Hall",
    anioPublicacion: 2008,
    estado: "Disponible",
    codigoCategoria: "CAT004", // Tecnología
    stock: 6
  }
])

use('bibliotecaProyecto');
db.libros.insertOne({
  codigoLibro: "LB005",
  titulo: "Introducción a la Inteligencia Artificial",
  autores: ["Stuart Russell", "Peter Norvig"],
  editorial: "Pearson",
  anioPublicacion: 2010,
  estado: "Disponible",
  codigoCategoria: "CAT001", // Ciencias
  stock: 4
})
// 4 prestamos

use('bibliotecaProyecto');

db.prestamos.insertMany([
  {
    carnetEstudiante: "2026001",
    codigoLibro: "LB001",
    username: "bibliotecario",
    fechaPrestamo: ISODate("2026-06-15T10:00:00Z"),
    fechaLimite: ISODate("2026-06-29T10:00:00Z"),
    fechaDevolucion: null,
    estadoPrestamo: "Activo"
  },
  {
    carnetEstudiante: "2026002",
    codigoLibro: "LB002",
    username: "bibliotecario",
    fechaPrestamo: ISODate("2026-06-10T14:30:00Z"),
    fechaLimite: ISODate("2026-06-24T14:30:00Z"),
    fechaDevolucion: ISODate("2026-06-20T09:00:00Z"),
    estadoPrestamo: "Devuelto"
  },
  {
    carnetEstudiante: "2026003",
    codigoLibro: "LB003",
    username: "bibliotecario",
    fechaPrestamo: ISODate("2026-06-05T09:15:00Z"),
    fechaLimite: ISODate("2026-06-19T09:15:00Z"),
    fechaDevolucion: null,
    estadoPrestamo: "Retrasado"
  },
  {
    carnetEstudiante: "2026004",
    codigoLibro: "LB004",
    username: "bibliotecario",
    fechaPrestamo: ISODate("2026-06-18T16:45:00Z"),
    fechaLimite: ISODate("2026-07-02T16:45:00Z"),
    fechaDevolucion: null,
    estadoPrestamo: "Activo"
  },
  {
    carnetEstudiante: "2026005",
    codigoLibro: "LB002",
    username: "bibliotecario",
    fechaPrestamo: ISODate("2026-06-01T11:20:00Z"),
    fechaLimite: ISODate("2026-06-15T11:20:00Z"),
    fechaDevolucion: ISODate("2026-06-14T15:00:00Z"),
    estadoPrestamo: "Devuelto"
  }
])


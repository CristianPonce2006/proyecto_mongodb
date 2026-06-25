//consultas básicas con find

//--simples--

// Estudiantes activos
use('bibliotecaProyecto');
db.estudiantes.find({ estado: "Activo" })

// Libros disponibles
use('bibliotecaProyecto');
db.libros.find({ estado: "Disponible" })

// Usuarios con rol Bibliotecario
use('bibliotecaProyecto');
db.usuarios.find({ rol: "Bibliotecario" })

// Categorías de Tecnología
use('bibliotecaProyecto');
db.categorias.find({ nombreCategoria: "Tecnología" })

//--Operadores lógicos--
// Estudiantes activos o suspendidos
use('bibliotecaProyecto');
db.estudiantes.find({ $or: [{ estado: "Activo" }, { estado: "Suspendido" }] })

// Libros de Ciencias y disponibles
use('bibliotecaProyecto');
db.libros.find({ $and: [{ codigoCategoria: "CAT001" }, { estado: "Disponible" }] })

// Usuarios que no sean Administrador
use('bibliotecaProyecto');
db.usuarios.find({ rol: { $ne: "Administrador" } })

// Préstamos que estén activos o retrasados
use('bibliotecaProyecto');
db.prestamos.find({ estadoPrestamo: { $in: ["Activo", "Retrasado"] } })

//  --Operadores de comparación--

// Libros publicados después de 2000
use('bibliotecaProyecto');
db.libros.find({ anioPublicacion: { $gt: 2000 } })

// Libros publicados entre 1980 y 2000
use('bibliotecaProyecto');
db.libros.find({ anioPublicacion: { $gte: 1980, $lte: 2000 } })

// Estudiantes con carnet mayor a "2026010"
use('bibliotecaProyecto');
db.estudiantes.find({ carnet: { $gt: "2026010" } })

// Libros con stock menor a 5
use('bibliotecaProyecto');
db.libros.find({ stock: { $lt: 5 } })

//---Consultas con proyección--

// Mostrar solo nombre y carnet de estudiantes
use('bibliotecaProyecto');
db.estudiantes.find({}, { nombreCompleto: 1, carnet: 1 })

// Mostrar título y autores de libros
use('bibliotecaProyecto');
db.libros.find({}, { titulo: 1, autores: 1 })

// Mostrar username y rol de usuarios
use('bibliotecaProyecto');
db.usuarios.find({}, { username: 1, rol: 1 })

// Mostrar carnet y estado de préstamos
use('bibliotecaProyecto');
db.prestamos.find({}, { carnetEstudiante: 1, estadoPrestamo: 1 })

//--consultas con sort()--
// Ordenar estudiantes por nombre
use('bibliotecaProyecto');
db.estudiantes.find().sort({ nombreCompleto: 1 })

// Ordenar libros por año de publicación descendente
use('bibliotecaProyecto');
db.libros.find().sort({ anioPublicacion: -1 })

// Ordenar préstamos por fecha límite ascendente
use('bibliotecaProyecto');
db.prestamos.find().sort({ fechaLimite: 1 })


//--Consultas con limit--
// Mostrar solo 3 estudiantes
use('bibliotecaProyecto');
db.estudiantes.find().limit(3)

// Mostrar 2 libros disponibles
use('bibliotecaProyecto');
db.libros.find({ estado: "Disponible" }).limit(2)

// Mostrar 5 préstamos activos
use('bibliotecaProyecto');
db.prestamos.find({ estadoPrestamo: "Activo" }).limit(5)

//---consultas sobre objetos embebidos--

// Estudiantes de Ingeniería en Sistemas
use('bibliotecaProyecto');
db.estudiantes.find({ "carrera.nombreCarrera": "Ingeniería en Sistemas" })

// Estudiantes cuya descripción de carrera contenga "software"
use('bibliotecaProyecto');
db.estudiantes.find({ "carrera.descripcion": /software/i })

//--consultas sobre arreglos o arrays

// Libros donde uno de los autores sea "Stephen Hawking"
use('bibliotecaProyecto');
db.libros.find({ autores: "Stephen Hawking" })

// Estudiantes que tengan el teléfono "7777-1234"
use('bibliotecaProyecto');
db.estudiantes.find({ telefonos: "7777-1234" })



//consultas con aggregate


//--consultas con $match
// Estudiantes activos
use('bibliotecaProyecto');
db.estudiantes.aggregate([{ $match: { estado: "Activo" } }])

// Libros disponibles
use('bibliotecaProyecto');
db.libros.aggregate([{ $match: { estado: "Disponible" } }])

// Usuarios con rol Administrador
use('bibliotecaProyecto');
db.usuarios.aggregate([{ $match: { rol: "Administrador" } }])

// Categorías de Ciencias
use('bibliotecaProyecto');
db.categorias.aggregate([{ $match: { nombreCategoria: "Ciencias" } }])

// Préstamos retrasados
use('bibliotecaProyecto');
db.prestamos.aggregate([{ $match: { estadoPrestamo: "Retrasado" } }])

//--consultas con $group



// Contar estudiantes por estado
use('bibliotecaProyecto');
db.estudiantes.aggregate([
  { $group: { _id: "$estado", total: { $sum: 1 } } }
])

// Contar libros por categoría
use('bibliotecaProyecto');
db.libros.aggregate([
  { $group: { _id: "$codigoCategoria", totalLibros: { $sum: 1 } } }
])

// Contar préstamos por estado
use('bibliotecaProyecto');
db.prestamos.aggregate([
  { $group: { _id: "$estadoPrestamo", totalPrestamos: { $sum: 1 } } }
])

// Contar usuarios por rol
use('bibliotecaProyecto');
db.usuarios.aggregate([
  { $group: { _id: "$rol", totalUsuarios: { $sum: 1 } } }
])

// Año más reciente de publicación por categoría
use('bibliotecaProyecto');
db.libros.aggregate([
  { $group: { _id: "$codigoCategoria", maxAnio: { $max: "$anioPublicacion" } } }
])


//--consultas con $sort

// Ordenar estudiantes por nombre
use('bibliotecaProyecto');
db.estudiantes.aggregate([{ $sort: { nombreCompleto: 1 } }])

// Ordenar libros por año de publicación descendente
use('bibliotecaProyecto');
db.libros.aggregate([{ $sort: { anioPublicacion: -1 } }])

// Ordenar préstamos por fecha límite ascendente
use('bibliotecaProyecto');
db.prestamos.aggregate([{ $sort: { fechaLimite: 1 } }])

// Ordenar usuarios por fecha de creación
use('bibliotecaProyecto');
db.usuarios.aggregate([{ $sort: { fechaCreacion: -1 } }])

// Ordenar categorías por nombre
use('bibliotecaProyecto');
db.categorias.aggregate([{ $sort: { nombreCategoria: 1 } }])


//--consultas con $limit

use('bibliotecaProyecto');

// Mostrar solo 5 estudiantes
use('bibliotecaProyecto');
db.estudiantes.aggregate([{ $limit: 5 }])

// Mostrar 2 libros
use('bibliotecaProyecto');
db.libros.aggregate([{ $limit: 2 }])

// Mostrar 2 usuarios
use('bibliotecaProyecto');
db.usuarios.aggregate([{ $limit: 2 }])

// Mostrar 4 préstamos
use('bibliotecaProyecto');
db.prestamos.aggregate([{ $limit: 4 }])

// Mostrar 5 categoría
use('bibliotecaProyecto');
db.categorias.aggregate([{ $limit: 5 }])


//--consultas con $lookup
// Relacionar préstamos con estudiantes
use('bibliotecaProyecto');
db.prestamos.aggregate([
  { $lookup: {
      from: "estudiantes",
      localField: "carnetEstudiante",
      foreignField: "carnet",
      as: "datosEstudiante"
  }}
])

// Relacionar préstamos con libros
use('bibliotecaProyecto');
db.prestamos.aggregate([
  { $lookup: {
      from: "libros",
      localField: "codigoLibro",
      foreignField: "codigoLibro",
      as: "datosLibro"
  }}
])

// Relacionar usuarios con roles
use('bibliotecaProyecto');
db.usuarios.aggregate([
  { $lookup: {
      from: "roles",
      localField: "rol",
      foreignField: "nombreRol",
      as: "datosRol"
  }}
])

// Relacionar libros con categorías
use('bibliotecaProyecto');
db.libros.aggregate([
  { $lookup: {
      from: "categorias",
      localField: "codigoCategoria",
      foreignField: "codigo",
      as: "datosCategoria"
  }}
])

// Relacionar préstamos con usuarios
use('bibliotecaProyecto');
db.prestamos.aggregate([
  { $lookup: {
      from: "usuarios",
      localField: "username",
      foreignField: "username",
      as: "datosUsuario"
  }}
])

//--consultas pipelines combinados

// Estudiantes activos, agrupados por carrera y ordenados
use('bibliotecaProyecto');
db.estudiantes.aggregate([
  { $match: { estado: "Activo" } },
  { $group: { _id: "$carrera.nombreCarrera", total: { $sum: 1 } } },
  { $sort: { total: -1 } }
])

// Libros disponibles, agrupados por categoría y limitados a 3
use('bibliotecaProyecto');
db.libros.aggregate([
  { $match: { estado: "Disponible" } },
  { $group: { _id: "$codigoCategoria", totalLibros: { $sum: 1 } } },
  { $sort: { totalLibros: -1 } },
  { $limit: 3 }
])

// Préstamos activos, con datos de estudiante y libro
use('bibliotecaProyecto');
db.prestamos.aggregate([
  { $match: { estadoPrestamo: "Activo" } },
  { $lookup: {
      from: "estudiantes",
      localField: "carnetEstudiante",
      foreignField: "carnet",
      as: "datosEstudiante"
  }},
  { $lookup: {
      from: "libros",
      localField: "codigoLibro",
      foreignField: "codigoLibro",
      as: "datosLibro"
  }}
])

// Usuarios activos, agrupados por rol y ordenados
use('bibliotecaProyecto');
db.usuarios.aggregate([
  { $match: { activo: true } },
  { $group: { _id: "$rol", totalUsuarios: { $sum: 1 } } },
  { $sort: { totalUsuarios: -1 } }
])

// Categorías con libros, mostrando solo nombre y total
use('bibliotecaProyecto');
db.libros.aggregate([
  { $lookup: {
      from: "categorias",
      localField: "codigoCategoria",
      foreignField: "codigo",
      as: "datosCategoria"
  }},
  { $group: { _id: "$codigoCategoria", totalLibros: { $sum: 1 } } },
  { $sort: { totalLibros: -1 } }
])

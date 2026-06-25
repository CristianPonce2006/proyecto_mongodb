//--Estudiantes--
use ('bibliotecaProyecto');
db.estudiantes.createIndex(
    {carnet: 1},
    {unique: true}
)

db.estudiantes.createIndex(
    {activo: 1}
)

db.estudiantes.createIndex({ "carrera.nombreCarrera": 1 })

// ---Usuarios-
db.usuarios.createIndex(
    { username: 1 },
    { unique: true }
)

db.usuarios.createIndex(
    { carnetEstudiante: 1, rol: 1 }
)

// --Roles--
db.roles.createIndex(
    { nombreRol: 1 },
    { unique: true }
)

//--Categorías--
db.categorias.createIndex(
    { codigo: 1 },
    { unique: true }
)

db.categorias.createIndex(
    { nombreCategoria: 1 },
    { unique: true }
)

// --Libros--
db.libros.createIndex(
    { codigoLibro: 1 },
    { unique: true }
)

db.libros.createIndex(
    { titulo: 1, autores: 1 }
)

db.libros.createIndex(
    { estado: 1 }
)

db.libros.createIndex(
    { codigoCategoria: 1 }
)

// --Prestamos--

db.prestamos.createIndex(
    {codigoLibro: 1}
)

db.prestamos.createIndex(
    {carnetEstudiante: 1}
)

db.prestamos.createIndex(
    {fechaLimite: 1}
)

db.prestamos.createIndex(
    {fechaPrestamo: 1}
)









// crear db
use ('bibliotecaProyecto');

//estudiantes
use ('bibliotecaProyecto');
db.createCollection("estudiantes",
    {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["carnet", "nombreCompleto", "carrera", "estado", "telefonos"],
                properties: {
                    carnet: { 
                        bsonType: "string", 
                        minLength: 1, 
                        maxLength: 20 
                    },
                    nombreCompleto: { 
                        bsonType: "string", 
                        minLength: 1, 
                        maxLength: 200 
                    },
                    telefonos: { 
                        bsonType: "array",
                        minItems: 1,
                        items: {
                            bsonType: "string", 
                            pattern: "^[0-9\\-]+$" 
                        }
                        
                    },
                    correoElectronico: { 
                        bsonType: ["string", "null"], 
                        pattern: "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$" 
                    },
                    estado: { 
                        bsonType: "string", 
                        enum: ["Activo", "Suspendido", "Egresado", "Retirado"] 
                    },
                    carrera: {
                        bsonType: "object",
                        required: ["nombreCarrera", "descripcion"],
                        properties: {
                            nombreCarrera: { 
                                bsonType: "string", 
                                minLength: 1, 
                                maxLength: 100 
                            },
                            descripcion: { 
                                bsonType: "string", 
                                maxLength: 255 
                            }
                        }
                    }
                }
            }
        },
        validationLevel: "strict",
        validationAction: "error"
    }
)

//usuarios
use ('bibliotecaProyecto');
db.createCollection("usuarios",
    {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["username", "passwordHash", "rol", "activo"],
                properties: {
                    username: { 
                        bsonType: "string", 
                        minLength: 3, 
                        maxLength: 50 
                    },
                    passwordHash: { 
                        bsonType: "string", 
                        minLength: 1, 
                        maxLength: 255 
                    },
                    rol: { 
                        bsonType: "string", 
                        enum: ["Administrador", "Bibliotecario", "Estudiante", "Supervisor"] 
                    },
                    activo: { 
                        bsonType: "bool" 
                    },
                    carnetEstudiante: { 
                        bsonType: ["string", "null"], 
                        description: "Carnet del estudiante si el usuario corresponde a un estudiante" 
                    },
                    fechaCreacion: { 
                        bsonType: "date" 
                    },
                    ultimoAcceso: { 
                        bsonType: ["date", "null"]
                    }
                }
            }
        },
        validationLevel: "strict",
        validationAction: "error"
    }
)

//roles
use ('bibliotecaProyecto');
db.createCollection("roles",
    {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["nombreRol", "descripcion", "activo"],
                properties: {
                    nombreRol: { 
                        bsonType: "string", 
                        minLength: 3, 
                        maxLength: 100 
                    },
                    descripcion: { 
                        bsonType: "string", 
                        maxLength: 255 
                    },
                    activo: { 
                        bsonType: "bool" 
                    },
                    fechaCreacion: { 
                        bsonType: "date" 
                    }
                }
            }
        },
        validationLevel: "strict",
        validationAction: "error"
    }
)

//categorías
use ('bibliotecaProyecto');
db.createCollection("categorias",
    {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["codigo","nombreCategoria", "descripcion"],
                properties: {
                    codigo: { 
                        bsonType: "string", 
                        minLength: 6, 
                        maxLength: 6 
                    },
                    nombreCategoria: { 
                        bsonType: "string", 
                        minLength: 1, 
                        maxLength: 100 
                    },
                    descripcion: { 
                        bsonType: "string", 
                        minLength: 1,
                        maxLength: 255 
                    },
                    fechaCreacion: { 
                        bsonType: "date" 
                    }
                }
            }
        },
        validationLevel: "strict",
        validationAction: "error"
    }
)

//libros
use ('bibliotecaProyecto');
db.createCollection("libros",
    {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["codigoLibro", "titulo", "autores", "editorial", "anioPublicacion", "codigoCategoria", "estado"],
                properties: {
                    codigoLibro: { 
                        bsonType: "string", 
                        minLength: 1, 
                        maxLength: 50 
                    },
                    titulo: { 
                        bsonType: "string", 
                        minLength: 1, 
                        maxLength: 200 
                    },
                    autores: { 
                        bsonType: "array", 
                        minItems: 1,
                        items: {
                            bsonType: "string",
                            minLength: 1,
                            maxLength: 150
                        }
                    },
                    editorial: { 
                        bsonType: "string", 
                        maxLength: 150 
                    },
                    anioPublicacion: { 
                        bsonType: "int", 
                        minimum: 1000, 
                        maximum: 2100 
                    },
                    estado: { 
                        bsonType: "string", 
                        enum: ["Disponible", "Eliminado"] 
                    },
                    codigoCategoria: {
                        bsonType: "string",
                        minLength: 6,
                        maxLength: 6
                    },
                    stock: {
                        bsonType: "int",
                        minimum: 0
                    }
                }
            }
        },
        validationLevel: "strict",
        validationAction: "error"
    }
)
//prestamos
use ('bibliotecaProyecto');
db.createCollection("prestamos",
    {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["carnetEstudiante", "codigoLibro", "username", "fechaPrestamo", "fechaLimite", "estadoPrestamo"],
                properties: {
                    carnetEstudiante: { 
                        bsonType: "string", 
                        minLength: 1, 
                        maxLength: 20 
                    },
                    codigoLibro: { 
                        bsonType: "string", 
                        minLength: 1, 
                        maxLength: 50 
                    },
                    username: { 
                        bsonType: "string", 
                        description: "Referencia al usuario que gestionó el préstamo" 
                    },
                    fechaPrestamo: { 
                        bsonType: "date" 
                    },
                    fechaLimite: { 
                        bsonType: "date" 
                    },
                    fechaDevolucion: { 
                        bsonType: ["date", "null"] 
                    },
                    estadoPrestamo: { 
                        bsonType: "string", 
                        enum: ["Activo", "Devuelto", "Retrasado", "Cancelado"] 
                    }
                }
            }
        },
        validationLevel: "strict",
        validationAction: "error"
    }
)




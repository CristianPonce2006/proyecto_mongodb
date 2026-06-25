use('admin');
db.createUser({
  user: "adminUser",
  pwd: "admin123",
  roles: [
    { role: "userAdminAnyDatabase", db: "admin" }
  ]
})

use('bibliotecaProyecto');
db.createUser({
  user: "supervisorUser",
  pwd: "super123",
  roles: [
    { role: "read", db: "bibliotecaProyecto" }
  ]
})


use('bibliotecaProyecto');
db.createUser({
  user: "gestorUser",
  pwd: "gestor123",
  roles: [
    { role: "dbAdmin", db: "bibliotecaProyecto" }
  ]
})

//rol personalizado
use('bibliotecaProyecto');
db.createRole({
  role: "bibliotecario",
  privileges: [
    {
      resource: { db: "bibliotecaProyecto", collection: "libros" },
      actions: ["find", "insert", "update", "remove"]
    },
    {
      resource: { db: "bibliotecaProyecto", collection: "categorias" },
      actions: ["find", "insert", "update", "remove"]
    }
  ],
  roles: []
})

use('bibliotecaProyecto');
db.createUser({
  user: "bibliotecarioUser",
  pwd: "bibliotecario123",
  roles: [
    { role: "bibliotecario", db: "bibliotecaProyecto" }
  ]
})


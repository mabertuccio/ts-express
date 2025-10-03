// 🔴 Día 3 - Router de Express y Rutas CRUD

/*
  📌 Router en Express

  Express permite modularizar las rutas usando Router().
  Esto ayuda a separar el código en diferentes archivos y mantener la app organizada.

  Ejemplo:
  - routes/usuarios.ts → contiene todas las rutas de usuarios.
  - app.ts → importa y usa ese router.

  Así se construyen APIs escalables.
*/

/*
  📌 CRUD en Express

  CRUD = Create, Read, Update, Delete.
  Es el patrón más común en APIs REST.

  Endpoints típicos:
  - POST /usuarios → crear usuario
  - GET /usuarios → obtener todos
  - GET /usuarios/:id → obtener uno
  - PUT /usuarios/:id → actualizar
  - DELETE /usuarios/:id → eliminar
*/

import express, { type Request, type Response } from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

// 🗂️ Datos en memoria
interface Usuario {
  id: number;
  username: string;
  password: string;
}

let usuarios: Usuario[] = [];
let nextId = 1;

// 🔹 Crear un Router para usuarios
const usuariosRouter = express.Router();

// ➕ Crear usuario
usuariosRouter.post("/", (req: Request, res: Response) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "❌ username y password requeridos" });
  }
  const nuevo = { id: nextId++, username, password };
  usuarios.push(nuevo);
  res.status(201).json({ mensaje: "✅ Usuario creado", usuario: nuevo });
});

// 📄 Obtener todos
usuariosRouter.get("/", (req: Request, res: Response) => {
  res.json(usuarios);
});

// 🔎 Obtener uno
usuariosRouter.get("/:id", (req: Request, res: Response) => {
  const usuario = usuarios.find((u) => u.id === Number(req.params.id));
  if (!usuario) return res.status(404).json({ error: "❌ No encontrado" });
  res.json(usuario);
});

// ✏️ Actualizar
usuariosRouter.put("/:id", (req: Request, res: Response) => {
  const usuario = usuarios.find((u) => u.id === Number(req.params.id));
  if (!usuario) return res.status(404).json({ error: "❌ No encontrado" });

  const { username, password } = req.body;
  if (username) usuario.username = username;
  if (password) usuario.password = password;

  res.json({ mensaje: "✅ Usuario actualizado", usuario });
});

// 🗑️ Eliminar
usuariosRouter.delete("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = usuarios.findIndex((u) => u.id === id);
  if (index === -1) return res.status(404).json({ error: "❌ No encontrado" });

  usuarios.splice(index, 1);
  res.json({ mensaje: `✅ Usuario con id=${id} eliminado` });
});

// Montar router en /usuarios
app.use("/usuarios", usuariosRouter);

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

/*
  📝 Mini-Ejercicios Día 3

  1. Agrega validación para que no se creen usuarios con el mismo username.
  2. Crea un middleware que bloquee DELETE si no se pasa un token en headers.
*/

/*
  💡 Tips Día 3

  1. Usa Routers para mantener tu API organizada por recursos.
  2. Empieza con datos en memoria antes de integrar una base de datos real.
*/

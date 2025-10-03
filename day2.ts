// 🔵 Día 2 - Express, HTTP y Rutas Básicas

/*
  📌 ¿Qué es Express?

  Express es un framework minimalista para Node.js que facilita:
  - Manejo de rutas y peticiones HTTP.
  - Uso de middlewares (funciones que procesan la request antes de llegar al controlador).
  - Construcción de APIs REST de forma rápida.

  Sin Express, tendrías que manejar las peticiones HTTP con el módulo nativo "http", que es más complejo.
*/

/*
  🌐 ¿Qué es HTTP?

  HTTP (HyperText Transfer Protocol) es el protocolo de comunicación entre clientes (navegadores, apps)
  y servidores.

  Métodos más comunes:
  - GET → obtener datos
  - POST → enviar/crear datos
  - PUT → actualizar datos
  - DELETE → eliminar datos

  Códigos de estado más usados:
  - 200 OK → petición exitosa
  - 201 Created → recurso creado
  - 400 Bad Request → error en la petición
  - 401 Unauthorized → no autorizado
  - 404 Not Found → recurso no encontrado
  - 500 Internal Server Error → error del servidor
*/

/*
  ⚙️ Middleware en Express

  Un middleware es una función que se ejecuta entre la petición y la respuesta.
  
  Se usa para:
  - Procesar datos (ej: convertir JSON).
  - Autenticación.
  - Logs de requests.
*/

import express, { type Request, type Response, type NextFunction } from "express";

const app = express();
const PORT = 3000;

// Middleware global para procesar JSON
app.use(express.json());

// Middleware de log
function logger(req: Request, res: Response, next: NextFunction) {
  console.log(`📝 ${req.method} -> ${req.url}`);
  next();
}
app.use(logger);

// 🏠 Ruta GET principal
app.get("/", (req: Request, res: Response) => {
  res.send("🏡 Bienvenido a mi API con Express!");
});

// 📤 Ruta POST para enviar datos
app.post("/datos", (req: Request, res: Response) => {
  const body = req.body;
  res.status(201).json({
    mensaje: "✅ Datos recibidos correctamente",
    datos: body,
  });
});

// 👤 Ruta GET con parámetro dinámico
app.get("/usuario/:id", (req: Request, res: Response) => {
  const idUsuario = req.params.id;
  res.status(200).send(`👤 Información del usuario con ID: ${idUsuario}`);
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

/*
  📝 Mini-Ejercicios Día 2

  1. Crea una ruta PUT /usuario/:id que responda "Usuario actualizado".
  2. Crea una ruta DELETE /usuario/:id que responda "Usuario eliminado".
*/

/*
  💡 Tips Día 2

  1. Siempre devuelve el código de estado correcto (ej: 201 al crear recursos).
  2. Usa middlewares para no repetir lógica (ej: validación o logs).
*/

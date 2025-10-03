// 🟢 Día 1 - Node.JS, Event Loop y TypeScript

/*
  ¿Qué es Node.JS?

  Node.JS es un entorno de ejecución que permite correr JavaScript fuera del navegador,
  usando el motor V8 de Chrome. Antes de Node, JS solo vivía en el navegador, pero ahora
  también se usa en servidores, scripts, automatización, etc.

  Características principales:
  - Es asíncrono y no bloqueante.
  - Usa un modelo de eventos (Event-driven).
  - Permite manejar muchas conexiones sin saturar el servidor.
*/

/*
  🔄 ¿Qué es el Event Loop?

  El Event Loop es el mecanismo que permite que Node.JS maneje miles de tareas concurrentes
  sin necesidad de múltiples hilos.

  Flujo Simplificado:
  1. Tu código principal corre en un solo hilo.
  2. Cuando hay tareas lentas (como I/O, requests a DB o archivos), se delegan a APIs de Node.
  3. Cuando terminan, se ponen en una "cola de callbacks".
  4. El Event Loop las ejecuta una por una cuando el call stack está libre.

  Esto hace que Node sea muy eficiente para apps con muchas conexiones (ej: APIs, chats, etc).
*/

/*
  🔷 ¿Por qué usar TypeScript con Node?

  TypeScript añade:
  - Tipado estático (reduce errores).
  - Interfaces y tipos personalizados.
  - Mejor autocompletado en el editor.
  - Escalabilidad para proyectos grandes.

  En el backend, TypeScript ayuda a que tu código sea más seguro y mantenible.
*/

// 📄 Ejemplo: array de usuarios con interfaz y funciones tipadas

interface Usuario {
  id: number;
  username: string;
  password: string;
}

// Array en memoria
let usuarios: Usuario[] = [];

// Función para agregar usuario
function agregarUsuario(username: string, password: string): Usuario {
  const nuevo: Usuario = {
    id: usuarios.length + 1,
    username,
    password,
  };
  usuarios.push(nuevo);
  return nuevo;
}

// Función para buscar usuario
function buscarUsuarioPorId(id: number): Usuario | undefined {
  return usuarios.find((u) => u.id === id);
}

// Demostración
console.log("➕ Creando usuarios...");
agregarUsuario("alice", "1234");
agregarUsuario("bob", "abcd");

console.log("📋 Lista de usuarios:", usuarios);
console.log("🔎 Buscando usuario con id=2:", buscarUsuarioPorId(2));

/*
  📝 Mini-Ejercicios Día 1

  1. Crea una función eliminarUsuario(id: number) que quite un usuario del array.
  2. Crea una función actualizarPassword(id: number, nuevaPassword: string).
*/

/*
  💡 Tips Día 1

  1. Usa interfaces para describir objetos, mejora la claridad del código.
  2. Evita usar "any", pierde las ventajas de TypeScript.
*/

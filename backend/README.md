# API REST del Sistema de Control de Rescates (Huellitas)

Servicio web del lado del servidor para registrar y gestionar animales rescatados.
Autor: Juan Daniel Santos Ponce. Materia: Desarrollo de Sistemas Informáticos, Actividad 8 (Unidad 4).

## Tecnologías
- Node.js y Express (servidor y rutas)
- MongoDB Atlas y Mongoose (base de datos documental)
- dotenv (variables de entorno) y cors

## Estructura
```
backend/
├── server.js                      Punto de entrada: conecta con MongoDB y publica la API
├── models/Rescate.js              Modelo de datos (campos y validaciones)
├── controllers/rescateController.js   Lógica del CRUD
├── routes/rescateRoutes.js        Rutas HTTP
├── .env.example                   Plantilla de variables de entorno
└── package.json
```

## Modelo Rescate
| Campo | Tipo | Valores |
|---|---|---|
| id | texto | Lo genera MongoDB |
| titulo | texto | Obligatorio |
| descripcion | texto | Opcional |
| categoria | texto | Perro, Gato, Silvestre (obligatorio) |
| urgencia | texto | Alta, Media, Baja (obligatorio) |
| estado | texto | Rescatado, En Tratamiento, En Adopción, Adoptado (por defecto: Rescatado) |

## Variables de entorno
Se definen en un archivo `.env` dentro de `backend/`, que **no se sube a GitHub**.
La plantilla `.env.example` muestra los nombres:

| Variable | Descripción |
|---|---|
| MONGODB_URI | Cadena de conexión de MongoDB Atlas, con el usuario, la contraseña y el nombre de la base (`huellitas`) |
| PORT | Puerto del servidor (por defecto 3000) |

## Instalación y ejecución
1. Entrar a la carpeta: `cd backend`
2. Instalar dependencias: `npm install`
3. Copiar `.env.example` como `.env` y completar `MONGODB_URI`.
4. En MongoDB Atlas, permitir la IP desde la que se ejecuta (Network Access).
5. Iniciar el servidor: `npm start`

Si todo está bien, la consola muestra `Conectado a MongoDB Atlas` y `Servidor escuchando en http://localhost:3000`.

## Endpoints
| Método | Ruta | Descripción | Código de éxito |
|---|---|---|---|
| GET | /rescates | Lista todos los casos | 200 |
| GET | /rescates/:id | Busca un caso | 200 |
| POST | /rescates | Registra un animal rescatado | 201 |
| PUT | /rescates/:id | Actualiza el estado o los detalles | 200 |
| DELETE | /rescates/:id | Elimina un registro | 200 |

Errores: 400 (datos o id no válidos), 404 (no encontrado) y 500 (error del servidor).

## Ejemplos con curl
```bash
# Registrar
curl -i -X POST http://localhost:3000/rescates -H "Content-Type: application/json" \
  -d '{"titulo":"Canela","descripcion":"Perra mestiza","categoria":"Perro","urgencia":"Alta"}'

# Listar
curl -i http://localhost:3000/rescates

# Actualizar el estado
curl -i -X PUT http://localhost:3000/rescates/ID -H "Content-Type: application/json" \
  -d '{"estado":"En Tratamiento"}'

# Eliminar
curl -i -X DELETE http://localhost:3000/rescates/ID
```

## Control de versiones
El trabajo se realizó en la rama `feature/backend-api` y se fusionó en `develop`.

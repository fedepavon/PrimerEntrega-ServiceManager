# Service Manager 🚀


## Descripción

Es una clase que se llama `ServiceManager` y sirve para manejar los servicios de un sistema de turnos y reservas (por ejemplo una peluquería o un lugar de estética).

Los servicios se guardan en un archivo JSON que está en `src/data/services.json` (todavía no uso base de datos, eso lo vemos más adelante en el curso). Con esta clase se puede hacer el famoso CRUD:

- **C**rear un servicio
- **R**ead / leer los servicios
- **U**pdate / actualizar uno
- **D**elete / borrar uno


## Cómo instalar

1. Bajás el repo:

   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd service-manager
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Crear tu archivo `.env` copiando el `.env.example`:

   ```bash
   cp .env.example .env
   ```

   Y adentro poner los valores, por ejemplo:

   ```
   PORT=8080
   NODE_ENV=development
   ```

## Cómo ejecutar

Para arrancar la app:

```bash
npm start
```

## Variables de entorno necesarias

| Variable   | Para qué sirve                       | Ejemplo       |
|------------|--------------------------------------|---------------|
| `PORT`     | El puerto donde corre la app         | `8080`        |
| `NODE_ENV` | Si es desarrollo o producción        | `development` |

Estas se revisan cuando arranca la app en `src/config/env.config.js`. Si te falta alguna, la app no arranca y te avisa cuál falta (esto me pareció re útil para no volverme loco después).

## Recurso: `services`

Cada servicio tiene esta pinta:

```json
{
  "id": 1,
  "name": "Corte de cabello",
  "description": "Corte de cabello clásico a tijera o máquina",
  "duration": 30,
  "price": 4500,
  "category": "peluqueria",
  "available": true
}
```

| Campo         | Tipo    | Qué es                                       |
|---------------|---------|----------------------------------------------|
| `id`          | number  | El número único, lo pone el programa solo    |
| `name`        | string  | El nombre del servicio                       |
| `description` | string  | Una descripción del servicio                 |
| `duration`    | number  | Cuánto dura en minutos                       |
| `price`       | number  | El precio                                    |
| `category`    | string  | La categoría                                 |
| `available`   | boolean | Si se puede reservar o no (true/false)       |

## Ejemplos de uso de los métodos

Primero importo la clase y creo una instancia:

```js
import { ServiceManager } from './src/managers/ServiceManager.js';

const serviceManager = new ServiceManager();
```

### `getServices()`

Devuelve todos los servicios en un array.

```js
const services = serviceManager.getServices();
console.log(services);
```

### `getServiceById(id)`

Busca un servicio por su id. Si no lo encuentra devuelve `null` y muestra un mensaje en la consola.

```js
const service = serviceManager.getServiceById(1);
console.log(service);
```

### `addService(serviceData)`


```js
const nuevoServicio = serviceManager.addService({
  name: 'Depilación facial',
  description: 'Depilación con cera para rostro',
  duration: 20,
  price: 2500,
  category: 'estetica',
  available: true,
});

console.log(nuevoServicio);
```

### `updateService(id, updatedData)`


```js
const servicioActualizado = serviceManager.updateService(1, {
  price: 5000,
  available: false,
});

console.log(servicioActualizado);
```

### `deleteService(id)`

Borra el servicio que le indiques. Te devuelve el que borró, o `null` si no lo encontró.

```js
const servicioEliminado = serviceManager.deleteService(1);
console.log(servicioEliminado);
```


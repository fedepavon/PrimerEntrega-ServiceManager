import { env } from './config/env.config.js';
import { ServiceManager } from './managers/ServiceManager.js';

// Si las variables de entorno faltan, env.config.js ya cortó la ejecución antes de llegar acá
console.log(`Iniciando app en modo "${env.nodeEnv}" (PORT=${env.port})`);

const serviceManager = new ServiceManager();

// --- Demostración de uso de los métodos de ServiceManager ---

console.log('\n--- getServices() ---');
console.log(serviceManager.getServices());

console.log('\n--- addService() ---');
const nuevoServicio = serviceManager.addService({
  name: 'Depilación facial',
  description: 'Depilación con cera para rostro',
  duration: 20,
  price: 2500,
  category: 'estetica',
  available: true,
});
console.log('Servicio creado:', nuevoServicio);

console.log('\n--- getServiceById() ---');
console.log(serviceManager.getServiceById(nuevoServicio.id));

console.log('\n--- updateService() ---');
const servicioActualizado = serviceManager.updateService(nuevoServicio.id, {
  price: 2800,
  available: false,
});
console.log('Servicio actualizado:', servicioActualizado);

console.log('\n--- deleteService() ---');
const servicioEliminado = serviceManager.deleteService(nuevoServicio.id);
console.log('Servicio eliminado:', servicioEliminado);

console.log('\n--- getServices() final ---');
console.log(serviceManager.getServices());

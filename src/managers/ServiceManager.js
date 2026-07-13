import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ruta por defecto al archivo de persistencia de servicios
const DEFAULT_PATH = path.join(__dirname, '..', 'data', 'services.json');

// Campos que todo servicio debe tener para ser considerado válido
const REQUIRED_FIELDS = [
  'name',
  'description',
  'duration',
  'price',
  'category',
  'available',
];

/**
 * ServiceManager
 * Administra la persistencia y operaciones CRUD sobre los servicios
 * de un sistema de turnos y reservas. Los datos se guardan en un
 * archivo JSON (services.json).
 */
export class ServiceManager {
  constructor(filePath = DEFAULT_PATH) {
    this.path = filePath;
    this.#ensureFileExists();
  }

  // Crea el archivo de datos si todavía no existe
  #ensureFileExists() {
    if (!fs.existsSync(this.path)) {
      fs.writeFileSync(this.path, JSON.stringify([], null, 2), 'utf-8');
    }
  }

  // Lee y parsea el archivo de servicios
  #readFile() {
    const content = fs.readFileSync(this.path, 'utf-8');
    try {
      return JSON.parse(content || '[]');
    } catch (error) {
      throw new Error('El archivo services.json contiene un JSON inválido');
    }
  }

  // Persiste el arreglo de servicios en el archivo
  #writeFile(services) {
    fs.writeFileSync(this.path, JSON.stringify(services, null, 2), 'utf-8');
  }

  // Genera un id numérico autoincremental en base al último existente
  #generateId(services) {
    if (services.length === 0) return 1;
    const maxId = Math.max(...services.map((s) => s.id));
    return maxId + 1;
  }

  // Verifica que estén presentes todos los campos requeridos de un servicio
  #validateServiceData(serviceData) {
    const missing = REQUIRED_FIELDS.filter(
      (field) => serviceData[field] === undefined || serviceData[field] === null || serviceData[field] === ''
    );
    return {
      isValid: missing.length === 0,
      missing,
    };
  }

  /**
   * Devuelve todos los servicios almacenados.
   * @returns {Array<Object>}
   */
  getServices() {
    return this.#readFile();
  }

  /**
   * Busca un servicio por id.
   * @param {number} id
   * @returns {Object|null}
   */
  getServiceById(id) {
    const services = this.#readFile();
    const service = services.find((s) => s.id === Number(id));
    if (!service) {
      console.error(`No se encontró ningún servicio con id ${id}`);
      return null;
    }
    return service;
  }

  /**
   * Agrega un nuevo servicio. El id se genera automáticamente.
   * @param {Object} serviceData - { name, description, duration, price, category, available }
   * @returns {Object|null} el servicio creado, o null si los datos son inválidos
   */
  addService(serviceData) {
    const { isValid, missing } = this.#validateServiceData(serviceData);

    if (!isValid) {
      console.error(
        `No se pudo agregar el servicio: faltan los campos [${missing.join(', ')}]`
      );
      return null;
    }

    const services = this.#readFile();

    const newService = {
      id: this.#generateId(services),
      name: serviceData.name,
      description: serviceData.description,
      duration: serviceData.duration,
      price: serviceData.price,
      category: serviceData.category,
      available: serviceData.available,
    };

    services.push(newService);
    this.#writeFile(services);

    return newService;
  }

  /**
   * Actualiza un servicio existente. No permite modificar el id.
   * @param {number} id
   * @param {Object} updatedData
   * @returns {Object|null} el servicio actualizado, o null si no existe
   */
  updateService(id, updatedData) {
    const services = this.#readFile();
    const index = services.findIndex((s) => s.id === Number(id));

    if (index === -1) {
      console.error(`No se pudo actualizar: no existe un servicio con id ${id}`);
      return null;
    }

    // Se descarta cualquier intento de sobreescribir el id
    const { id: _ignoredId, ...safeUpdatedData } = updatedData;

    const updatedService = {
      ...services[index],
      ...safeUpdatedData,
      id: services[index].id,
    };

    services[index] = updatedService;
    this.#writeFile(services);

    return updatedService;
  }

  /**
   * Elimina un servicio por id.
   * @param {number} id
   * @returns {Object|null} el servicio eliminado, o null si no existe
   */
  deleteService(id) {
    const services = this.#readFile();
    const index = services.findIndex((s) => s.id === Number(id));

    if (index === -1) {
      console.error(`No se pudo eliminar: no existe un servicio con id ${id}`);
      return null;
    }

    const [deletedService] = services.splice(index, 1);
    this.#writeFile(services);

    return deletedService;
  }
}

export default ServiceManager;

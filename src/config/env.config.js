import dotenv from 'dotenv';

// Carga las variables definidas en el archivo .env hacia process.env
dotenv.config();

// Lista de variables de entorno obligatorias para que la app pueda iniciar
const REQUIRED_ENV_VARS = ['PORT', 'NODE_ENV'];

/**
 * Valida que todas las variables de entorno requeridas estén presentes.
 * Si falta alguna, corta la ejecución de la app con un mensaje claro.
 */
function validateEnv() {
  const missingVars = REQUIRED_ENV_VARS.filter((key) => {
    const value = process.env[key];
    return value === undefined || value === '';
  });

  if (missingVars.length > 0) {
    console.error(
      `[env.config] Faltan variables de entorno requeridas: ${missingVars.join(', ')}. ` +
        'Revisá tu archivo .env (podés basarte en .env.example).'
    );
    process.exit(1);
  }
}

validateEnv();

// Objeto de configuración centralizado que se usa en el resto de la app
export const env = {
  port: process.env.PORT,
  nodeEnv: process.env.NODE_ENV,
};

export default env;

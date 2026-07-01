// Determinar automáticamente la URL base de la API
export const fetchAutomatic = () => {
  const env = import.meta.env.VITE_API_BASE;
  return env;
};

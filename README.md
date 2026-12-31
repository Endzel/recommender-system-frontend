# recommender-system-frontend
Front-end para un sistema de aplicación web destinado a recomendaciones turísticas a grupos.

## Preparación de la build

Ejecuta en un terminal adecuado estos comandos

``` bash
# Instalar dependencias
npm install

# Ejecuta el servidor y lo mantiene en espera de peticiones
npm run dev

# Hace un build del proyecto. API_URL es la dirección de la API (por defecto, http://127.0.0.1:8000/api/)
API_URL=https://ejemplo.com/api/ npm run build

# Resuelve problemas de dependencias en el proyecto. Puedes añadir la flag --force para obligar a ejecutar las modificaciones cuando no sea posible convencionalmente
npm audit fix
```

# Stage 1: Build del frontend
FROM node:20-alpine as build
WORKDIR /app

# Copiamos los archivos de package y lock
COPY package*.json ./

# Instalamos dependencias
RUN npm install

# Copiamos todo el proyecto
COPY . .

# Construimos la versión de producción
RUN npm run build

# Stage 2: Servir con Nginx
FROM nginx:stable-alpine
# Copiamos la build al servidor Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Copiamos configuración personalizada de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exponemos el puerto 80 (dentro del contenedor)
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]


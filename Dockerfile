# Stage 1: build the website with Node
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# The browser calls /api on the same address, so one image works everywhere
ENV VITE_API_URL=/api
RUN npm run build

# Stage 2: the final image has only nginx and the built files (not root)
FROM nginxinc/nginx-unprivileged:1.30-alpine
# Where nginx sends /api requests. Can be changed when the container starts
ENV BACKEND_URL=http://backend:3000
# Lets nginx find the backend by its name (fills NGINX_LOCAL_RESOLVERS)
ENV NGINX_ENTRYPOINT_LOCAL_RESOLVERS=1
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080

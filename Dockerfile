FROM node:20 AS build
ARG VITE_BACKEND_URL=https://psychic-zebra-g4rqwvqgxrw9c9xj4-3000.app.github.dev/api/v1
COPY package.json .
COPY package-lock.json .
RUN npm install
COPY . .
RUN npm run build

FROM nginx AS final
WORKDIR /usr/share/nginx/html
COPY --from=build /build/dist .
FROM node:20-alpine AS build
COPY . /app
WORKDIR /app
RUN npm ci && npm run build

FROM node:20-alpine
RUN npm install -g serve
COPY --from=build /app/dist /app/dist
WORKDIR /app
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]

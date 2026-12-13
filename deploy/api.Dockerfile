FROM node:24-alpine
ENV NODE_ENV=production
WORKDIR /app/server
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev
COPY server/src ./src
COPY contract /app/contract
USER node
EXPOSE 3001
CMD ["node", "src/index.js"]

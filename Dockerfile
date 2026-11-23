# PLACEHOLDER SAMPLE — not the final course app (used by DEMO-06 step 8 integration stage)
FROM node:24-alpine
WORKDIR /app
COPY package.json ./
COPY packages ./packages
COPY src ./src
ENV PORT=3000
EXPOSE 3000
USER node
CMD ["node", "src/server.js"]

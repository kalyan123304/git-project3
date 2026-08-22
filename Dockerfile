# Node.js Lightweight Production Container
FROM node:20-alpine AS runner

WORKDIR /app

# Copy dependency manifests
COPY package.json package-lock.json ./

# Copy complete project codebase
COPY . .

# Set environment variables
ENV NODE_ENV=production
ENV PORT=3000

# Expose HTTP and WebSocket port
EXPOSE 3000

# Health check probe
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/api/health', (r) => {if (r.statusCode !== 200) process.exit(1);})"

# Run the production server
CMD ["node", "server.js"]

FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application code
COPY . .

# Create data directory for volumes
RUN mkdir -p /app/data

# Expose port
EXPOSE 5000

# Set environment variable for data directory
ENV DATA_DIR=/app/data
ENV PORT=5000

# Start the server
CMD ["node", "server.js"]

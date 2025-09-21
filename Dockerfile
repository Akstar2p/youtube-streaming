# Use Node.js LTS image
FROM node:18

# Set working directory
WORKDIR /app

# Copy package files first (for efficient caching)
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy rest of the source code
COPY . .

# Expose the app port
EXPOSE 5000

# Start the app
CMD ["node", "src/app.js"]

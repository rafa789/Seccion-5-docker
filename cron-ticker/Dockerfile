FROM node:24-alpine3.21 as deps

# cd /app
WORKDIR /app

#copy files
COPY package.json ./

# install dependencies
RUN npm install

FROM node:24-alpine3.21 as builder

# cd /app
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
#copy files
COPY . .

#run tests
RUN npm test


FROM node:24-alpine3.21 as deps-prod
# cd /app
WORKDIR /app

#copy files
COPY package.json ./
# install production dependencies
RUN npm install --omit=dev

FROM node:24-alpine3.21 as runner

# cd /app
WORKDIR /app

#copy files
COPY --from=deps-prod /app/node_modules ./node_modules
COPY app.js ./
COPY task/ ./task

# run app
CMD ["node", "app.js"]
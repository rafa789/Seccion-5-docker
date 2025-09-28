FROM node:24-alpine3.21

# cd /app
WORKDIR /app

#copy files
COPY package.json ./

# install dependencies
RUN npm install

#copy files
COPY . .

#run tests
RUN npm test

# eliminar archivos innecesarios
RUN rm -rf tests && rm -rf node_modules

# install production dependencies
RUN npm install --prod

# run app
CMD ["node", "app.js"]
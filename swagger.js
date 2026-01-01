const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Blagues (Jokes API)',
      version: '1.0.0',
      description: 'Documentation de mon API versionnée pour le projet Blagues',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Serveur de développement',
      },
    ],
  },
  // Chemin vers les fichiers contenant les annotations Swagger
  apis: ['./routes/*.js'], 
};

const specs = swaggerJsdoc(options);
module.exports = specs;
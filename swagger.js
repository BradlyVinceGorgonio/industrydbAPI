const path = require('path');
const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Industry Database API',
            version: '1.0.0',
            description: 'API documentation for the Industry Database',
        },
    },
    apis: [path.join(__dirname, 'swaggerdocs', '*.js')], // Path to your JSdoc endpoints
};

const swaggerSpec = swaggerJSDoc(options);

function setupSwagger(app) {
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

module.exports = setupSwagger;

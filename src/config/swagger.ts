// swagger.js
import swaggerJsdoc from "swagger-jsdoc";

export const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Expense Tracker API",
      version: "1.0.0",
      description: "Expense Tracker API Documentation",
    },
    servers: [
      {
        url:  `http://localhost:${process.env.PORT || 8000}`,
      },
    ],

    // JWT intergration
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },

    security: [{ bearerAuth: [] }],
  },
  apis: ["./src/routes/*.ts"], // comment API
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);

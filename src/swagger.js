const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'ViBa API',
    version: '1.0.0',
    description: 'REST API backend para Chrono Kidnapper'
  },
  components: {
    securitySchemes: {
      BearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    }
  },
  paths: {
    '/api/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Registrar usuario',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['nickname', 'email', 'password'],
                properties: {
                  nickname: { type: 'string', example: 'Player1' },
                  email: { type: 'string', example: 'player@example.com' },
                  password: { type: 'string', example: 'secret123' },
                  birthdate: { type: 'string', format: 'date', example: '2000-01-15' }
                }
              }
            }
          }
        },
        responses: {
          201: { description: 'Usuario registrado exitosamente' },
          409: { description: 'Email ya en uso' }
        }
      }
    },
    '/api/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Iniciar sesión',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string', example: 'player@example.com' },
                  password: { type: 'string', example: 'secret123' }
                }
              }
            }
          }
        },
        responses: {
          200: { description: 'Login exitoso' },
          401: { description: 'Credenciales inválidas' }
        }
      }
    },
    '/api/auth/me': {
      get: {
        tags: ['Auth'],
        summary: 'Obtener perfil del usuario',
        security: [{ BearerAuth: [] }],
        responses: {
          200: { description: 'Perfil del usuario' },
          401: { description: 'No autorizado' }
        }
      }
    },
    '/api/inventory': {
      get: {
        tags: ['Inventory'],
        summary: 'Obtener inventario',
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            in: 'query',
            name: 'type',
            schema: { type: 'string', enum: ['unique', 'stackable'] },
            description: 'Filtrar por tipo de ítem'
          }
        ],
        responses: { 200: { description: 'Lista de ítems' } }
      }
    },
    '/api/inventory/add': {
      post: {
        tags: ['Inventory'],
        summary: 'Agregar ítem',
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'type'],
                properties: {
                  name: { type: 'string', example: 'Espada legendaria' },
                  type: { type: 'string', enum: ['unique', 'stackable'] }
                }
              }
            }
          }
        },
        responses: { 201: { description: 'Ítem agregado' } }
      }
    },
    '/api/inventory/{itemId}': {
      delete: {
        tags: ['Inventory'],
        summary: 'Eliminar/reducir ítem',
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            in: 'path',
            name: 'itemId',
            required: true,
            schema: { type: 'string' }
          }
        ],
        responses: {
          200: { description: 'Ítem eliminado o reducido' },
          404: { description: 'Ítem no encontrado' }
        }
      }
    },
    '/api/progress': {
      get: {
        tags: ['Progress'],
        summary: 'Obtener progreso del jugador',
        security: [{ BearerAuth: [] }],
        responses: { 200: { description: 'Progreso del jugador' } }
      }
    },
    '/api/progress/submit': {
      post: {
        tags: ['Progress'],
        summary: 'Enviar puntuación de nivel',
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['level', 'score'],
                properties: {
                  level: { type: 'integer', example: 2 },
                  score: { type: 'integer', minimum: 0, maximum: 5, example: 4 }
                }
              }
            }
          }
        },
        responses: { 200: { description: 'Puntuación enviada' } }
      }
    }
  }
};

module.exports = swaggerSpec;

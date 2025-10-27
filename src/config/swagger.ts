import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Personal Movies & TV Shows API',
      version: '1.0.0',
      description: 'RESTful API for managing a personal collection of favorite movies and TV shows',
      contact: {
        name: 'API Support',
        email: 'support@example.com',
      },
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3000}/api/${process.env.API_VERSION || 'v1'}`,
        description: 'Development server',
      },
    ],
    components: {
      schemas: {
        Entry: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid', description: 'Unique identifier for the entry' },
            title: { type: 'string', example: 'Inception' },
            type: { type: 'string', enum: ['Movie', 'TV Show'], example: 'Movie' },
            director: { type: 'string', example: 'Christopher Nolan' },
            budget: { type: 'number', format: 'decimal', description: 'Budget in millions USD', example: 160.0 },
            location: { type: 'string', example: 'Los Angeles, USA' },
            duration: { type: 'integer', description: 'Duration in minutes', example: 148 },
            year: { type: 'integer', example: 2010 },
            genre: { type: 'string', nullable: true, example: 'Sci-Fi Thriller' },
            rating: { type: 'number', format: 'decimal', nullable: true, example: 8.8 },
            description: { type: 'string', nullable: true, example: 'A thief who steals corporate secrets...' },
            is_favorite: { type: 'boolean', default: false },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' },
          },
        },
        CreateEntry: {
          type: 'object',
          required: ['title', 'type', 'director', 'location', 'duration', 'year'],
          properties: {
            title: { type: 'string', example: 'Inception' },
            type: { type: 'string', enum: ['Movie', 'TV Show'], example: 'Movie' },
            director: { type: 'string', example: 'Christopher Nolan' },
            budget: { type: 'number', format: 'decimal', description: 'Budget in millions USD', example: 160.0 },
            location: { type: 'string', example: 'Los Angeles, USA' },
            duration: { type: 'integer', description: 'Duration in minutes', example: 148 },
            year: { type: 'integer', example: 2010 },
            genre: { type: 'string', nullable: true, example: 'Sci-Fi Thriller' },
            rating: { type: 'number', format: 'decimal', nullable: true, example: 8.8 },
            description: { type: 'string', nullable: true, example: 'A thief who steals corporate secrets...' },
            is_favorite: { type: 'boolean', default: false },
          },
        },
        StatsResponse: {
          type: 'object',
          properties: {
            total_entries: { type: 'integer', example: 50 },
            by_type: { 
              type: 'object',
              properties: {
                "Movie": { type: 'integer', example: 30 },
                "TV Show": { type: 'integer', example: 20 },
              }
            },
            average_rating: { type: 'number', format: 'decimal', example: 7.8 },
            total_budget: { type: 'number', format: 'decimal', example: 5000.0 },
            favorites_count: { type: 'integer', example: 15 },
          },
        },
        ErrorResponse: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: {
                    type: 'object',
                    properties: {
                        code: { type: 'string', example: 'VALIDATION_ERROR' },
                        message: { type: 'string', example: 'Validation failed' },
                        details: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    field: { type: 'string', example: 'year' },
                                    message: { type: 'string', example: 'Year must be between 1888 and 2026' }
                                }
                            }
                        }
                    }
                }
            }
        }
      },
    },
  },
  apis: ['./src/routes/*.ts'], // Path to the API docs
};

export const swaggerSpec = swaggerJsdoc(options);
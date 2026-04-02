const swaggerDefinition = {
    openapi: '3.0.0',
    info: {
        title: 'Authentication API',
        version: '1.0.0',
        description: 'A simple authentication system with password-based auth',
        contact: {
            name: 'API Support',
            email: 'support@example.com'
        }
    },
    servers: [
        {
            url: 'http://localhost:3000',
            description: 'Development server'
        }
    ],
    paths: {
        '/auth/password/register': {
            post: {
                tags: ['Authentication'],
                summary: 'Register a new user',
                description: 'Create a new user account with email and password',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                required: ['username', 'password'],
                                properties: {
                                    username: {
                                        type: 'string',
                                        format: 'email',
                                        description: 'User email address',
                                        example: 'user@example.com'
                                    },
                                    password: {
                                        type: 'string',
                                        minLength: 6,
                                        description: 'User password (min 6 characters)',
                                        example: 'password123'
                                    }
                                }
                            }
                        }
                    }
                },
                responses: {
                    '201': {
                        description: 'User registered successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: true
                                        },
                                        message: {
                                            type: 'string',
                                            example: 'User registered successfully'
                                        }
                                    }
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Bad request - user already exists or invalid data',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: false
                                        },
                                        message: {
                                            type: 'string',
                                            example: 'User already exists'
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        },
        '/auth/password/login': {
            post: {
                tags: ['Authentication'],
                summary: 'Login user',
                description: 'Authenticate user with email and password',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                required: ['username', 'password'],
                                properties: {
                                    username: {
                                        type: 'string',
                                        format: 'email',
                                        description: 'User email address',
                                        example: 'user@example.com'
                                    },
                                    password: {
                                        type: 'string',
                                        description: 'User password',
                                        example: 'password123'
                                    }
                                }
                            }
                        }
                    }
                },
                responses: {
                    '200': {
                        description: 'Login successful',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: true
                                        },
                                        message: {
                                            type: 'string',
                                            example: 'Login successful'
                                        }
                                    }
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Invalid credentials',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: false
                                        },
                                        message: {
                                            type: 'string',
                                            example: 'Invalid credentials'
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        },
        '/auth/session/login': {
            post: {
                tags: ['Session Authentication'],
                summary: 'Login and create session',
                description: 'Authenticate user and create a session',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                required: ['username', 'password'],
                                properties: {
                                    username: {
                                        type: 'string',
                                        format: 'email',
                                        description: 'User email address',
                                        example: 'user@example.com'
                                    },
                                    password: {
                                        type: 'string',
                                        description: 'User password',
                                        example: 'password123'
                                    }
                                }
                            }
                        }
                    }
                },
                responses: {
                    '200': {
                        description: 'Session created successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: true
                                        },
                                        sessionId: {
                                            type: 'string',
                                            description: 'Session ID for subsequent requests',
                                            example: 'abc123def456...'
                                        }
                                    }
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Invalid credentials',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ErrorResponse'
                                }
                            }
                        }
                    }
                }
            }
        },
        '/auth/session/verify': {
            get: {
                tags: ['Session Authentication'],
                summary: 'Verify session',
                description: 'Verify if session is valid and active',
                security: [{
                    bearerAuth: []
                }],
                responses: {
                    '200': {
                        description: 'Session is valid',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: true
                                        },
                                        username: {
                                            type: 'string',
                                            example: 'user@example.com'
                                        }
                                    }
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Invalid or expired session',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ErrorResponse'
                                }
                            }
                        }
                    }
                }
            }
        },
        '/auth/session/logout': {
            post: {
                tags: ['Session Authentication'],
                summary: 'Logout and destroy session',
                description: 'Destroy the current session',
                security: [{
                    bearerAuth: []
                }],
                responses: {
                    '200': {
                        description: 'Logged out successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/SuccessResponse'
                                }
                            }
                        }
                    }
                }
            }
        },
        '/auth/token/login': {
            post: {
                tags: ['Token Authentication'],
                summary: 'Login and get JWT token',
                description: 'Authenticate user and receive JWT token',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                required: ['username', 'password'],
                                properties: {
                                    username: {
                                        type: 'string',
                                        format: 'email',
                                        description: 'User email address',
                                        example: 'user@example.com'
                                    },
                                    password: {
                                        type: 'string',
                                        description: 'User password',
                                        example: 'password123'
                                    }
                                }
                            }
                        }
                    }
                },
                responses: {
                    '200': {
                        description: 'Token generated successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: true
                                        },
                                        token: {
                                            type: 'string',
                                            description: 'JWT token for subsequent requests',
                                            example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
                                        }
                                    }
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Invalid credentials',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ErrorResponse'
                                }
                            }
                        }
                    }
                }
            }
        },
        '/auth/token/verify': {
            get: {
                tags: ['Token Authentication'],
                summary: 'Verify JWT token',
                description: 'Verify if JWT token is valid and not expired',
                security: [{
                    bearerAuth: []
                }],
                responses: {
                    '200': {
                        description: 'Token is valid',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: true
                                        },
                                        user: {
                                            type: 'string',
                                            example: 'user@example.com'
                                        }
                                    }
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Invalid or expired token',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: false
                                        },
                                        message: {
                                            type: 'string',
                                            example: 'Invalid or expired wristband!'
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    },
    components: {
        schemas: {
            Error: {
                type: 'object',
                required: ['error'],
                properties: {
                    error: {
                        type: 'string',
                        description: 'Error message'
                    }
                }
            },
            ErrorResponse: {
                type: 'object',
                properties: {
                    success: {
                        type: 'boolean',
                        example: false
                    },
                    message: {
                        type: 'string',
                        description: 'Error message',
                        example: 'Invalid credentials'
                    }
                }
            },
            SuccessResponse: {
                type: 'object',
                required: ['success', 'message'],
                properties: {
                    success: {
                        type: 'boolean',
                        description: 'Operation success status'
                    },
                    message: {
                        type: 'string',
                        description: 'Response message'
                    }
                }
            }
        },
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
                description: 'Enter your Bearer token (JWT or Session ID)'
            }
        }
    },
    tags: [
        {
            name: 'Authentication',
            description: 'Password-based authentication endpoints'
        },
        {
            name: 'Session Authentication',
            description: 'Session-based authentication endpoints'
        },
        {
            name: 'Token Authentication',
            description: 'JWT token-based authentication endpoints'
        }
    ]
};

module.exports = swaggerDefinition;

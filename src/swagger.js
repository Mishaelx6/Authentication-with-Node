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
        }
    },
    tags: [
        {
            name: 'Authentication',
            description: 'Authentication endpoints'
        }
    ]
};

module.exports = swaggerDefinition;

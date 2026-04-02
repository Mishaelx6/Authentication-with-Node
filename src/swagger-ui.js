const swaggerDefinition = require('./swagger');

// Generate Swagger HTML UI
function generateSwaggerHTML() {
    return `
<!DOCTYPE html>
<html>
<head>
    <title>Authentication API Documentation</title>
    <link rel="stylesheet" type="text/css" href="https://unpkg.com/swagger-ui-dist@3.52.5/swagger-ui.css" />
    <style>
        html { box-sizing: border-box; overflow: -moz-scrollbars-vertical; overflow-y: scroll; }
        *, *:before, *:after { box-sizing: inherit; }
        body { margin:0; background: #fafafa; }
    </style>
</head>
<body>
    <div id="swagger-ui"></div>
    <script src="https://unpkg.com/swagger-ui-dist@3.52.5/swagger-ui-bundle.js"></script>
    <script src="https://unpkg.com/swagger-ui-dist@3.52.5/swagger-ui-standalone-preset.js"></script>
    <script>
        window.onload = function() {
            const ui = SwaggerUIBundle({
                url: '/api-docs',
                dom_id: '#swagger-ui',
                deepLinking: true,
                presets: [
                    SwaggerUIBundle.presets.apis,
                    SwaggerUIStandalonePreset
                ],
                plugins: [
                    SwaggerUIBundle.plugins.DownloadUrl
                ],
                layout: "StandaloneLayout"
            });
        };
    </script>
</body>
</html>`;
}

// Add swagger routes to server
function addSwaggerRoutes(server) {
    const originalListen = server.listen;
    
    server.listen = function(...args) {
        const serverInstance = originalListen.apply(this, args);
        
        // Add swagger documentation endpoint
        serverInstance.on('request', (req, res) => {
            if (req.url === '/api-docs' && req.method === 'GET') {
                res.setHeader('Content-Type', 'application/json');
                res.writeHead(200);
                res.end(JSON.stringify(swaggerDefinition));
                return true;
            }
            
            if (req.url === '/docs' && req.method === 'GET') {
                res.setHeader('Content-Type', 'text/html');
                res.writeHead(200);
                res.end(generateSwaggerHTML());
                return true;
            }
        });
        
        return serverInstance;
    };
}

module.exports = {
    swaggerDefinition,
    generateSwaggerHTML,
    addSwaggerRoutes
};

const http = require('http');
const passwordAuth = require('./auth/password');
const { addSwaggerRoutes } = require('./swagger-ui');
// we will add session and token import next
const Port = 3000;

const server = http.createServer((req, res) => {
    const { url, method } = req;
    let body = '';
    
    req.on('data', chunk => {
        body += chunk.toString();
    });
    
    req.on('end', () => {
      let payload = {};
      try{ if(body) {
        payload = JSON.parse(body);
      }}
      catch(error) {
        console.error('Error parsing request body:', error);
      }

    //   PASSword Based Route
    if(url === '/auth/password/register' && method === 'POST') {
      const result = passwordAuth.register(payload.username, payload.password);
      res.writeHead(result.success ? 201 : 400, {'Content-Type': 'application/json'});
      return res.end(JSON.stringify(result));
    }
    if(url ==='/auth/password/login' && method === 'POST') {
      const result = passwordAuth.login(payload.username, payload.password);
      res.writeHead(result.success ? 200 : 401, {'Content-Type': 'application/json'});
      return res.end(JSON.stringify(result));
      
    }
    // default case
    res.writeHead(404);
    res.end(JSON.stringify({message: 'Route not found'}));

    });
});

// Add swagger documentation routes
addSwaggerRoutes(server);

server.listen(Port, () => {
    console.log(`Server running on port ${Port}`);
    console.log(`API Documentation: http://localhost:${Port}/docs`);
    console.log(`Swagger JSON: http://localhost:${Port}/api-docs`);
});
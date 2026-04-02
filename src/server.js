const http = require('http');
const passwordAuth = require('./auth/password');
const sessionAuth = require('./auth/session');
const tokenAuth = require('./auth/token');
const { generateSwaggerHTML } = require('./swagger-ui');
const swaggerDefinition = require('./swagger');
// we will add session and token import next
const Port = 3000;

const server = http.createServer((req, res) => {
    const { url, method } = req;
    
    // Handle swagger documentation routes first
    if (url === '/api-docs' && method === 'GET') {
        res.setHeader('Content-Type', 'application/json');
        res.writeHead(200);
        res.end(JSON.stringify(swaggerDefinition));
        return;
    }
    
    if (url === '/docs' && method === 'GET') {
        res.setHeader('Content-Type', 'text/html');
        res.writeHead(200);
        res.end(generateSwaggerHTML());
        return;
    }
    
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

    // Session-based authentication routes
    if(url === '/auth/session/login' && method === 'POST') {
      const passwordResult = passwordAuth.login(payload.username, payload.password);
      if (!passwordResult.success) {
        res.writeHead(401, {'Content-Type': 'application/json'});
        return res.end(JSON.stringify(passwordResult));
      }
      
      const sessionId = sessionAuth.createSession(payload.username);
      res.writeHead(200, {'Content-Type': 'application/json'});
      return res.end(JSON.stringify({success: true, sessionId}));
    }

    if(url === '/auth/session/verify' && method === 'GET') {
      const sessionId = req.headers.authorization?.replace('Bearer ', '');
      const session = sessionAuth.getSession(sessionId);
      
      if (!session) {
        res.writeHead(401, {'Content-Type': 'application/json'});
        return res.end(JSON.stringify({success: false, message: 'Invalid or expired session'}));
      }
      
      res.writeHead(200, {'Content-Type': 'application/json'});
      return res.end(JSON.stringify({success: true, username: session.username}));
    }

    if(url === '/auth/session/logout' && method === 'POST') {
      const sessionId = req.headers.authorization?.replace('Bearer ', '');
      sessionAuth.destroySession(sessionId);
      res.writeHead(200, {'Content-Type': 'application/json'});
      return res.end(JSON.stringify({success: true, message: 'Logged out successfully'}));
    }

    // Token-based authentication routes
    if(url === '/auth/token/login' && method === 'POST') {
      const passwordResult = passwordAuth.login(payload.username, payload.password);
      if (!passwordResult.success) {
        res.writeHead(401, {'Content-Type': 'application/json'});
        return res.end(JSON.stringify(passwordResult));
      }
      
      const tokenResult = tokenAuth.loginAndIssueToken(payload.username, payload.password);
      res.writeHead(tokenResult.success ? 200 : 401, {'Content-Type': 'application/json'});
      return res.end(JSON.stringify(tokenResult));
    }

    if(url === '/auth/token/verify' && method === 'GET') {
      const token = req.headers.authorization?.replace('Bearer ', '');
      const result = tokenAuth.verify(token);
      
      res.writeHead(result.success ? 200 : 401, {'Content-Type': 'application/json'});
      return res.end(JSON.stringify(result));
    }
    // default case
    res.writeHead(404);
    res.end(JSON.stringify({message: 'Route not found'}));

    });
});

server.listen(Port, () => {
    console.log(`Server running on port ${Port}`);
    console.log(`API Documentation: http://localhost:${Port}/docs`);
    console.log(`Swagger JSON: http://localhost:${Port}/api-docs`);
});
const { createProxyMiddleware } = require('http-proxy-middleware');

// Durante el desarrollo, redirige las llamadas a la API hacia el servidor mock (puerto 4000).
module.exports = function setupProxy(app) {
  app.use(
    createProxyMiddleware(['/api', '/graphql'], {
      target: 'http://localhost:4000',
      changeOrigin: true,
    })
  );
};

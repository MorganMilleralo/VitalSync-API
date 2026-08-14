const request = require('supertest');
const createApp = require('../src/app');

const app = createApp();

//VALIDAR QUE EL ENDPOINT DE SALUD FUNCIONA
describe('API Endpoints', () => {
  test('GET /health debe retornar 200 OK', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
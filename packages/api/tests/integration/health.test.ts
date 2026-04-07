import request from 'supertest';
import app from '../../src/app.js';

describe('GET /api/v1/health', () => {
  it('returns 200 with status ok', async () => {
    const response = await request(app).get('/api/v1/health');

    expect(response.status).toBe(200);
    expect(response.body.data.status).toBe('ok');
  });

  it('returns a valid ISO timestamp', async () => {
    const response = await request(app).get('/api/v1/health');

    const { timestamp } = response.body.data;
    expect(timestamp).toBeDefined();
    // Date.parse returns NaN for invalid date strings
    expect(Number.isNaN(Date.parse(timestamp))).toBe(false);
  });

  it('returns the full expected response shape', async () => {
    const response = await request(app).get('/api/v1/health');

    expect(response.body).toEqual({
      data: {
        status: 'ok',
        timestamp: expect.any(String),
        uptime: expect.any(Number),
      },
    });
  });
});

describe('Unknown routes', () => {
  it('returns 404 for non-existent endpoints', async () => {
    const response = await request(app).get('/api/v1/nonexistent');

    expect(response.status).toBe(404);
  });
});

import request from 'supertest';

import app from '../src/app';

describe('Payload Microservice', () => {
    it('should return payload by id', async () => {
        const res = await request(app).get('/payload/20078621783');
        expect(res.statusCode).toBe(200);
        expect(res.body.id).toBe(20078621783);
    });

    it('should return payload by token', async () => {
        const res = await request(app).get('/payload/token/FKJEHEWRKERWER-WEREWR-WEREEQQ');
        expect(res.statusCode).toBe(200);
        expect(res.body.token).toBe('FKJEHEWRKERWER-WEREWR-WEREEQQ');
    });

    it('should process new payload via POST', async () => {
        const newPayload = {
            id: 123456,
            token: 'NEW-TOKEN-123',
            merchant: { id: 1, name: 'Test Store' },
            currency: { id: 1, name: 'USD', symbol: '$' },
            status: 1
        };
        const res = await request(app)
            .post('/payload')
            .send(newPayload)
            .set('Accept', 'application/json');
        expect(res.statusCode).toBe(201);
        expect(res.body.message).toBe('Payload processed successfully');
        expect(res.body.payload).toEqual(newPayload);
    });
});

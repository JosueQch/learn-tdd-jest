import express from 'express';

const app = express();

app.use(express.json());

const payload = {
    id: 20078621783,
    token: 'FKJEHEWRKERWER-WEREWR-WEREEQQ',
    merchant: {
        id: 652,
        name: "Tito's store"
    },
    currency: {
        id: 2,
        name: 'Dolar USA',
        symbol: '$'
    },
    status: 5
};


app.get('/payload/:id', (req, res) => {
    if (Number(req.params.id) === payload.id) {
        return res.status(200).json(payload);
    }
    res.status(404).json({ error: 'Not found' });
});

app.get('/payload/token/:token', (req, res) => {
    if (req.params.token === payload.token) {
        return res.status(200).json(payload);
    }
    res.status(404).json({ error: 'Not found' });
});

// New POST endpoint for processing payload
app.post('/payload', (req, res) => {
    const newPayload = req.body;
    // Here you can add validation or processing logic
    // For now, just echo back the received payload
    res.status(201).json({
        message: 'Payload processed successfully',
        payload: newPayload
    });
});

export default app;
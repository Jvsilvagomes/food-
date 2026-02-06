import express from 'express';
import 'dotenv/config';
import foodRoutes from './routes/foodRoute.js';

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Restaurante aberto e funcionando!🍔');
});

// Rotas
app.use('/foods', foodRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Rota não encontrada' });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});

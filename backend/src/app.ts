import express from 'express';
import cors from 'cors';
import coursesRoutes from './routes/coursesRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", coursesRoutes);

export default app;
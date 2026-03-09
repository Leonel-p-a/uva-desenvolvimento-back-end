import express from 'express';
import cors from 'cors';
import coursesRoutes from './routes/coursesRoutes.js';
import enrollmentRoutes from './routes/enrollmentRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", coursesRoutes);
app.use("/api", enrollmentRoutes);

export default app;
import express from 'express';
import cors from 'cors';
import { urlRouter } from './routes/url.routes';
import { redirectRouter } from './routes/redirect.routes';

const app = express();
const PORT = process.env.PORT || 3000;
const FRONTEND_URL = process.env.FRONTEND_BASE_URL || 'http://localhost:5173';

app.use(cors({
  origin: FRONTEND_URL,
  credentials: true,
}));
app.use(express.json());

app.use('/api', urlRouter);
app.use('/', redirectRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

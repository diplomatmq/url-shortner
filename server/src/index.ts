import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { urlRouter } from './routes/url.routes';
import { redirectRouter } from './routes/redirect.routes';

const app = express();

app.use(cors({
  origin: env.FRONTEND_BASE_URL,
  credentials: true,
}));
app.use(express.json());

app.use('/api', urlRouter);
app.use('/', redirectRouter);

app.listen(env.PORT, () => {
  console.log(`✓ Server running on http://localhost:${env.PORT}`);
  console.log(`✓ Frontend URL: ${env.FRONTEND_BASE_URL}`);
});

import { Router } from 'express';
import { shortenUrl, getStats, getAnalytics } from '../controllers/url.controller';

export const urlRouter = Router();

urlRouter.post('/shorten', shortenUrl);
urlRouter.get('/stats/:statsCode', getStats);
urlRouter.get('/analytics/:statsCode', getAnalytics);

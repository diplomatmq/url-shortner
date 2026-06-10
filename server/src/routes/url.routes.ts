import { Router } from 'express';
import { shortenUrl, getStats } from '../controllers/url.controller';

export const urlRouter = Router();

urlRouter.post('/shorten', shortenUrl);
urlRouter.get('/stats/:statsCode', getStats);

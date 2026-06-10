import { Router } from 'express';
import { redirect } from '../controllers/redirect.controller';

export const redirectRouter = Router();

redirectRouter.get('/:shortCode', redirect);

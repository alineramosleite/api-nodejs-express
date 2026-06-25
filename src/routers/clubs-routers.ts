import { Router } from 'express';
import * as ClubsController from '../controllers/clubs-controller';

const clubsRouter = Router();

clubsRouter.get('/clubs', ClubsController.getClubsController);

export default clubsRouter;

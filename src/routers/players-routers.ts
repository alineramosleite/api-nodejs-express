import { Router } from 'express';
import * as PlayerController from '../controllers/players-controller';

const playersRouter = Router();

playersRouter.get('/players', PlayerController.getPlayersController);
playersRouter.get('/players/:id', PlayerController.getPlayerByIdController);
playersRouter.post('/players', PlayerController.createPlayerController);
playersRouter.delete('/players/:id', PlayerController.deletePlayerController);
playersRouter.patch('/players/:id', PlayerController.updatePlayerController);

export default playersRouter;

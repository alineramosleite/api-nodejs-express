import { Request, Response } from 'express';
import { UpdatePlayerModel } from '../models/uptade-player-model';
import * as PlayersService from '../services/players-service';

export const getPlayersController = async (req: Request, res: Response) => {
  const httpResponse = await PlayersService.getPlayersService();

  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getPlayerByIdController = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      message: 'Invalid player ID',
    });
  }

  const httpResponse = await PlayersService.getPlayerByIdService(id);

  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const createPlayerController = async (req: Request, res: Response) => {
  const httpResponse = await PlayersService.createPlayerService(req.body);

  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const deletePlayerController = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      message: 'Invalid player ID',
    });
  }

  const httpResponse = await PlayersService.deletePlayerService(id);

  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const updatePlayerController = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const player: UpdatePlayerModel = req.body;

  if (isNaN(id)) {
    return res.status(400).json({
      message: 'Invalid player ID',
    });
  }

  const httpResponse = await PlayersService.updatePlayerService(id, player);

  res.status(httpResponse.statusCode).json(httpResponse.body);
};

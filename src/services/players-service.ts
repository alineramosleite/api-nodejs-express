import { HttpResponse } from '../models/http-response-model';
import { PlayerModel } from '../models/player-model';
import { UpdatePlayerModel } from '../models/uptade-player-model';
import * as PlayersRepository from '../repositories/players-repository';
import { HttpStatus } from '../utils/http-status';

export const getPlayersService = async (): Promise<HttpResponse> => {
  const data = await PlayersRepository.getPlayersRepository();

  if (data.length > 0) {
    return HttpStatus.ok(data);
  }
  return HttpStatus.noContent();
};

export const getPlayerByIdService = async (
  id: number
): Promise<HttpResponse> => {
  const data = await PlayersRepository.getPlayerByIdRepository(id);

  if (data) {
    return HttpStatus.ok(data);
  }
  return HttpStatus.notFound();
};

export const createPlayerService = async (
  player: PlayerModel
): Promise<HttpResponse> => {
  const createdPlayer = await PlayersRepository.createPlayerRepository(player);

  if (createdPlayer) {
    return HttpStatus.created({
      message: 'Created',
      createdPlayer,
    });
  }
  return HttpStatus.badRequest();
};

export const deletePlayerService = async (
  id: number
): Promise<HttpResponse> => {
  const deletePlayer = await PlayersRepository.deletePlayerRepository(id);

  if (deletePlayer) {
    return await HttpStatus.ok({
      message: 'Deleted',
      deletePlayer,
    });
  }
  return await HttpStatus.notFound();
};

export const updatePlayerService = async (
  id: number,
  player: UpdatePlayerModel
): Promise<HttpResponse> => {
  const updatePlayer = await PlayersRepository.updatePlayerRepository(
    id,
    player
  );

  if (updatePlayer) {
    return HttpStatus.ok({ message: 'Updated', updatePlayer });
  }
  return HttpStatus.noContent();
};

import playersData from '../data/players.json';
import { CreatePlayerModel } from '../models/create-player-model';
import { PlayerModel } from '../models/player-model';
import { UpdatePlayerModel } from '../models/uptade-player-model';

const database: PlayerModel[] = playersData.players as PlayerModel[];

export const getPlayersRepository = async (): Promise<PlayerModel[]> => {
  return database;
};

export const getPlayerByIdRepository = async (
  id: number
): Promise<PlayerModel | undefined> => {
  return database.find((player) => player.id === id);
};

export const createPlayerRepository = async (
  player: CreatePlayerModel
): Promise<PlayerModel> => {
  const newPlayer: PlayerModel = {
    id: database.length + 1,
    ...player,
  };

  database.push(newPlayer);

  return newPlayer;
};

export const deletePlayerRepository = async (
  id: number
): Promise<PlayerModel | undefined> => {
  const index = database.findIndex((player) => player.id === id);

  if (index < 0) {
    return undefined;
  }

  const deletePlayer = database[index];
  database.splice(index, 1);
  return deletePlayer;
};

export const updatePlayerRepository = async (
  id: number,
  player: UpdatePlayerModel
): Promise<PlayerModel | undefined> => {
  const index = database.findIndex((p) => p.id === id);

  if (index < 0) {
    return undefined;
  }

  const currentPlayer = database[index]!;

  const updatedPlayer: PlayerModel = {
    ...currentPlayer,
    ...player,
    id,
  };

  database[index] = updatedPlayer;

  return updatedPlayer;
};

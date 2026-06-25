import clubsData from '../data/clubs.json';
import { ClubModel } from '../models/club-model';

const database: ClubModel[] = clubsData.clubs as ClubModel[];

export const getClubsRepository = async (): Promise<ClubModel[]> => {
  console.log(database);
  return database;
};

export const getClubByIdRepository = async (
  id: number
): Promise<ClubModel | undefined> => {
  return database.find((club) => club.id === id);
};

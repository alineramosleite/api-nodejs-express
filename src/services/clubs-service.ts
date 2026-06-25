import * as ClubsRepository from '../repositories/clubs-repository';
import { HttpStatus } from '../utils/http-status';

export const getClubsService = async (): Promise<any> => {
  const data = await ClubsRepository.getClubsRepository();

  if (data) {
    return HttpStatus.ok(data);
  }
  return HttpStatus.noContent();
};

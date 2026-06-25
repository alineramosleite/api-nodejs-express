export interface PlayerModel {
  id: number;
  number: number;
  name: string;
  position: string;
  nationality: string;
  statistics: {
    appearances: number;
    goals: number;
    assists: number;
    shots: number;
    yellowCards: number;
    redCards: number;
  };
  clubId: number;
  clubName: string;
}

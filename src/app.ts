import express from 'express';
import routerClubs from './routers/clubs-routers';
import routerPlayers from './routers/players-routers';

function createApp() {
  const app = express();
  const API_PREFIX = '/api';

  app.use(express.json());

  app.use(API_PREFIX, routerPlayers);
  app.use(API_PREFIX, routerClubs);

  return app;
}
export default createApp;

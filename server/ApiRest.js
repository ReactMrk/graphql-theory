import express from "express";
import cors from 'cors';

const setupApiRest = () => {
  const players = [];

  const app = express();
  const port = 5000;

  app.use(cors());
  app.use(express.json());

  app.listen(port, () => {
    console.log(`API Rest server is running on: http://localhost:${port}/`);
  });

  app.get("/players", async (req, res) => {
    const playersResult = await Promise.all(
      players.map(async player => {
        return {
          ...player,
          knownAs: await new Promise((resolver) => {
            setTimeout(() => resolver(`${player.firstName}-${player.lastName}`), 2000);
          })
        };
      })
    );
    await res.status(200).json(playersResult);
  });

  app.get("/player/:id", async (req, res) => {
    await res.status(200).json(players.find(player => player.id == req.params.id));
  });

  app.get("/oneplayer", async (req, res) => {
    await res.status(200).json(players.find(player => player.id == req.query.id));
  });

  app.post("/player", async (req, res) => {
    players.push(req.body.player);
    const playersResult = await Promise.all(
      players.map(async player => {
        return {
          ...player,
          knownAs: await new Promise((resolver) => {
            setTimeout(() => resolver(`${player.firstName}-${player.lastName}`), 2000);
          })
        };
      })
    );
    await res.status(200).json(playersResult);
  });
};

export { setupApiRest };
import { readFileSync } from "fs";
import { buildSchema } from "graphql";

let players = [];

const typeDefs = buildSchema(
  readFileSync("./server/graphQl/player/player.graphql", "utf8")
);

const resolvers = {
  Query: {
    getPlayers: () => players,
    getPlayerByName: async (_, args) => {
      return players.find(player => player.firstName === args.firstName);
    }
  },
  Mutation: {
    addPlayer: (_, { player } ) => {
      players.push(player);
      return players;
    }
  },
  Player: {
    async knownAs(player) {
      return await new Promise((resolver) => {
        setTimeout(() => resolver(`${player.firstName}-${player.lastName}`), 2000);
      });
    },
  },
};

export { typeDefs, resolvers };

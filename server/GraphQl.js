import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { schema } from './graphQl/index.js';

const setupGraphQl = async () => {

  const server = new ApolloServer({
    schema: schema
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
  });

  console.log(`GraphQL Server is running on: ${url}`);

};

export { setupGraphQl };
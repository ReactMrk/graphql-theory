import merge from 'lodash.merge';
import { makeExecutableSchema } from '@graphql-tools/schema'
import { typeDefs as playerTypeDefs, resolvers as playerResolvers } from './player/player.js';

const schema = makeExecutableSchema({
  typeDefs: [
    playerTypeDefs
  ],
  resolvers: merge(
    playerResolvers
  )
});

export { schema };
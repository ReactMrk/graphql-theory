import { gql } from '@apollo/client';

const playerFragment = gql`
  fragment playerFields on Player {
    club
    firstName
    lastName
    position
    knownAs
  }
`;

const GET_PLAYERS = gql`
  query Query {
    getPlayers {
      ...playerFields
    }
  }
  ${playerFragment}
`;

const GET_PLAYER_BY_NAME = gql`
    query Query($firstName: String!) {
        getPlayerByName(firstName: $firstName) {
            ...playerFields
        }
    }
    ${playerFragment}
`;

const ADD_PLAYER = gql`
  mutation Mutation($player: InputPlayer) {
    addPlayer(player: $player) {
      ...playerFields
    }
  }
  ${playerFragment}
`;

export { GET_PLAYERS, ADD_PLAYER, GET_PLAYER_BY_NAME }

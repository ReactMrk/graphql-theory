import {useEffect, useState} from 'react';
import { useMutation, useLazyQuery } from '@apollo/react-hooks'
import { GET_PLAYERS, ADD_PLAYER, GET_PLAYER_BY_NAME } from '../queries';
import PlayerForm from './PlayerForm';
import PlayerList from './PlayerList';
import PlayerSearch from "./PlayerSearch.jsx";


const AppWithGraphql = () => {
  const [getPlayers] = useLazyQuery(GET_PLAYERS);
  const [addPlayerQuery] = useMutation(ADD_PLAYER);
  const [getPlayerByName] = useLazyQuery(GET_PLAYER_BY_NAME);
  const [players, setPlayers] = useState([]);
  
  const handleOnSubmitForm = formInputs => {
    const { firstName, lastName, position, club } = formInputs;
    addPlayerQuery({
      variables: { player: { firstName, lastName, position, club }},
      onCompleted: res => setPlayers(res.addPlayer)
    });
  };

  useEffect(() => {
    getPlayers({
      onCompleted: res => setPlayers(res.getPlayers)
    });
  }, [getPlayers, setPlayers]);

  return (
      <div className='w-6/12'>
        <h1 className='text-center'>GraphQl</h1>
        <PlayerForm handleOnSubmitForm={handleOnSubmitForm}/>
        <PlayerList players={players}/>
        <PlayerSearch getPlayerByName={getPlayerByName}/>
      </div>
  )
};

export default AppWithGraphql;

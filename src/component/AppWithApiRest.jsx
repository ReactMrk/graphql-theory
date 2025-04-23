import { useEffect, useState } from 'react';
import { useFetch } from '../queries';
import PlayerForm from './PlayerForm';
import PlayerList from './PlayerList';

const AppWithApiRest = () => {
  const [players, setPlayers] = useState([]);
  const playerApiQuery = useFetch();

  const handleOnSubmitForm = async formInputs => {
    const { firstName, lastName, position, club } = formInputs;
    playerApiQuery({
      endpoint: "player",
      method: "POST", 
      body: JSON.stringify({ 
        player: { firstName, lastName, position, club }
      }),
      onCompleted: response => setPlayers(response)
    });
  };

  useEffect(() => {
    playerApiQuery({
      endpoint: "players",
      method: "GET",
      onCompleted: response => setPlayers(response)
    });
  }, []);

  return (
    <div className="w-6/12">
      <h1 className='text-center'>Api Rest</h1>
      <PlayerForm handleOnSubmitForm={handleOnSubmitForm} />
      <PlayerList players={players}/>
    </div>
  )
};

export default AppWithApiRest;
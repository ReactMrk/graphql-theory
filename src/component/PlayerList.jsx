const PlayerList = ({ players }) => {
  if (!players || players.length === 0) return null;
  return (
    <div className='mt-8'>
      <div className="flex flex-row flex-wrap">
        {players.map(player => {
          const { firstName, lastName, position, club, knownAs } = player;
          return (
            <div key={`${firstName}-${lastName}`} className="py-[15px] px-0 ml-5 mb-5 bg-white w-64">
              <p><span>First Name:</span> {firstName}</p>
              <p><span>Last Name:</span> {lastName}</p>
              <p><span>Position:</span> {position}</p>
              <p><span>Club:</span> {club}</p>
              <p><span>Known as:</span> {knownAs}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
};

export default PlayerList;
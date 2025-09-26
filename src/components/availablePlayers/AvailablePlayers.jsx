import React, { use } from 'react';
import PlayerCard from '../playerCard/PlayerCard';


const AvailablePlayers = ({playersPromise,setAvailableBalance,availableBalance,purchesedPlayers,setPurchesedPlayers}) => {
    const playersData=use(playersPromise)
   // console.log(playersData)
    return (
        <div className='max-w-[1200px] mx-auto gap-4 grid grid-cols-1 md:grid-cols-3'>


       {
        playersData.map(player=> <PlayerCard setPurchesedPlayers={setPurchesedPlayers} purchesedPlayers={purchesedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} player={player}></PlayerCard> 
        
        
        
      

)
       }


        </div>
    );
};

export default AvailablePlayers;
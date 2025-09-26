import React from 'react';

const SelectedCard = ({player,removePlayer}) => {

    const handleRemove=()=>{
        removePlayer(player)
    }
    return (
         <div className='flex justify-between items-center p-4 my-4 border-1 border-gray-300 rounded-2xl'>

                <div className='flex gap-4'>
                <div>
                <img className='h-[50px] w-[50px] rounded-xl' src={player.playerImage} alt="" />
            </div>
            <div>
                <h1>{player.playerName}</h1>
                <p>{player.playingRole}</p>
            </div>
            </div>
            <div onClick={handleRemove}>
                <img src="https://i.ibb.co.com/ymyzKbpd/Frame.png" alt="" />
            </div>

            </div>
    );
};

export default SelectedCard;
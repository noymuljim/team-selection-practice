import React, { useState } from 'react';
import userImg from '../../assets/Group.png'
import flagImg from '../../assets/report 1.png'
import { toast } from 'react-toastify';
const PlayerCard = ({player,setAvailableBalance,availableBalance,purchesedPlayers,setPurchesedPlayers}) => {


    const [isSelected,setIsSelected]=useState(false)








    const handleSelected=(playerdata)=>{
        const playerPrice=parseInt(playerdata.price.split(',').join('').split('USD').join(''))
        if(availableBalance< playerPrice){
           // alert('xxxxx')
           toast('not enough coins')
            return
        }
        if(purchesedPlayers.length===6){
            toast('6 players complete!')
            return
        }
        setIsSelected(true)
        setAvailableBalance(availableBalance - playerPrice);

        setPurchesedPlayers([...purchesedPlayers,playerdata])


        toast('player purched')
    }

    

    return (
          <div className="card bg-base-100 shadow-sm p-4">
  <figure>
    <img className='w-full h-[300px] object-cover'
      src={player.playerImage}
      alt="Shoes" />
  </figure>
  <div className="">
   <div className='flex gap-4 my-4'>
    <img src={userImg} alt="" /> 
   <h2 className="card-title">{player.playerName}</h2>
   </div>

   <div className='flex items-center justify-between py-4 border-b border-gray-300'>
    <div className='flex items-center gap-4'>
    <img src={flagImg} alt="" /> <h1>{player.country}</h1>
   </div>
   <div>
   <h1 className='border-1 border-blue-600 p-1 rounded-3xl bg-blue-100'>{player.playingRole}</h1>
   </div>
   </div>

   <div className='flex justify-between items-center py-2'>
    <h1 className='font-semibold'>Rating</h1>
    <h1>{player.rating}</h1>
   </div>
   <div className='flex justify-between items-center py-2'>
    <h1 className='font-semibold'>{player.battingStyle}</h1>
    <h1>{player.bowlingStyle}</h1>
   </div>




   <div className='flex justify-between items-center'>
    <h1 className='font-semibold'>Price: <span>222222</span></h1>







     <button disabled={isSelected} onClick={()=>{

        
        handleSelected(player) 
    
    
    }} 
        className="btn">{isSelected?'Selected':'Choose player'}</button>
   </div>
        
  </div>
</div>
    );
};

export default PlayerCard;
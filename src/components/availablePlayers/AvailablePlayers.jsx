import React, { use } from 'react';
import userImg from '../../assets/Group.png'
import flagImg from '../../assets/report 1.png'

const AvailablePlayers = ({playersPromise}) => {
    const playersData=use(playersPromise)
    console.log(playersData)
    return (
        <div className='max-w-[1200px] mx-auto gap-4 grid grid-cols-1 md:grid-cols-3'>


       {
        playersData.map(player=>
        
        
        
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
 <button className="btn">Choose Player</button>
   </div>
        
  </div>
</div>)
       }


        </div>
    );
};

export default AvailablePlayers;
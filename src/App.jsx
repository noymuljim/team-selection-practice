import React, { Suspense, useState } from 'react';
import Navbar from './components/navbar/Navbar';
import AvailablePlayers from './components/availablePlayers/AvailablePlayers';
import SelectedPlayers from './components/selectedPlayers/SelectedPlayers';


const playersPromise=fetch('/players.json').then(res=>res.json())



const App = () => {

  const [toggle,setToggle]=useState(true)
  return (
    <div>
      <Navbar></Navbar>

      <div className='max-w-[1200px] mx-auto flex justify-between items-center'>
        <h1 className='text-2xl font-bold'>Available Players</h1>
        <div>
          <button onClick={()=> setToggle(true)} className={`py-3 px-4 font-bold border border-gray-300 border-r-0 rounded-l-2xl ${toggle?' bg-amber-400':''}`}>Available</button>
          <button onClick={()=> setToggle(false)} className={`py-3 px-4 font-bold border border-gray-300 rounded-r-2xl border-l-0 ${toggle===false?' bg-amber-400':''}`}>Selected <span>(0)</span></button>
        </div>
      </div>



{
  toggle?
      <Suspense fallback={<p className='flex justify-center items-center'><span className="loading loading-ring loading-lg"></span></p>}>
        <AvailablePlayers playersPromise={playersPromise}></AvailablePlayers>
      </Suspense>:

      <SelectedPlayers></SelectedPlayers>
}
      

      

    </div>
  );
};

export default App;
import React, { Suspense, useState } from 'react';
import Navbar from './components/navbar/Navbar';
import AvailablePlayers from './components/availablePlayers/AvailablePlayers';
import SelectedPlayers from './components/selectedPlayers/SelectedPlayers';

 import { ToastContainer} from 'react-toastify';


const playersPromise=fetch('/players.json').then(res=>res.json())



const App = () => {

  const [toggle,setToggle]=useState(true)


  const[availableBalance,setAvailableBalance]= useState(60000000)


  const [purchesedPlayers,setPurchesedPlayers]=useState([])
  ///console.log(purchesedPlayers)


  const removePlayer=(p)=>{
//console.log(p)
const filteredData = purchesedPlayers.filter(ply=>ply.playerName!== p.playerName)
setPurchesedPlayers(filteredData)
setAvailableBalance(availableBalance+parseInt(p.price.split(',').join('').split('USD').join('')))
  }


  return (
    <div>
      <Navbar availableBalance={availableBalance}></Navbar>

      <div className='max-w-[1200px] mx-auto flex flex-col gap-[20px] md:flex-row justify-between items-center'>
        <h1 className='text-2xl font-bold'>{toggle?'Available Players':`selected players (${purchesedPlayers.length}/6)`}</h1>
        <div>
          <button onClick={()=> setToggle(true)} className={`py-3 px-4 font-bold border border-gray-300 border-r-0 rounded-l-2xl ${toggle?' bg-amber-400':''}`}>Available</button>
          <button onClick={()=> setToggle(false)} className={`py-3 px-4 font-bold border border-gray-300 rounded-r-2xl border-l-0 ${toggle===false?' bg-amber-400':''}`}>Selected <span>({purchesedPlayers.length})</span></button>
        </div>
      </div>



{
  toggle?
      <Suspense fallback={<p className='flex justify-center items-center'><span className="loading loading-ring loading-lg"></span></p>}>
      <AvailablePlayers setPurchesedPlayers={setPurchesedPlayers} purchesedPlayers={purchesedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} playersPromise={playersPromise}></AvailablePlayers>
      </Suspense>:

      <SelectedPlayers removePlayer={removePlayer} purchesedPlayers={purchesedPlayers}></SelectedPlayers>
}
      

      

<ToastContainer />

    </div>
  );
};

export default App;
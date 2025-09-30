import React, { useState } from 'react'
import MovieList from "../components/MovieList";
import Filter from "../components/Filter";
import AddMovie from "../components/AddMovie";

const Home = () => {
  // modal state variable
  const [modal, setModal] = useState(false);

  return (
    <div className="relative">
      <div className="">
        <h1 className="text-4xl font-bold text-center my-4">Movie App</h1>
        <Filter />
      </div>
      
      <div className="flex justify-between mx-4 my-4">
        <h1 className="text-2xl font-bold mb-4">Movie</h1>
        <button onClick={() => setModal(true)} className="bg-blue-400 text-white px-2 rounded-md cursor-pointer hover:bg-blue-500">Add Movie</button>
      </div>
      <div className="w-full m-4">
        <MovieList />
      </div>


      {modal ? (
        <div>
          <div className={`absolute inset-0 bg-black/30 backdrop-blur-[0.2rem] z-40 h-full transition-all duration-3000 ease-in-out animate-slide-in`}></div>
          <AddMovie setModal={setModal}/>
        </div>
      ) : (
        ""
      )}
    </div>
  )
}

export default Home
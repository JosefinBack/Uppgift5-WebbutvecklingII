"use strict";

import './App.css';
import Header from './components/Header.jsx';
import pets from './data/data.js';
import PetCard from './components/PetCard.jsx';
import { useState } from 'react';
import PetForm from './components/PetForm.jsx';



function App() {

  const [petList, setPetList] = useState(pets);

  // delete a pet from the list
  function deletePet(id) {
    const updatedList = petList.filter(function (pet) {
      return pet.id !== id;
    });

    setPetList(updatedList);
  }

  return (
    <div>
      <Header />

      <main>
        <h2>Dagens patienter</h2>
        <button id="addPetButton">+ Lägg till djur</button>

        <PetForm />

        <div className="petListDiv">
          {petList.map(function (pet) {
            return (
              <PetCard
                key={pet.id}
                id={pet.id}
                namn={pet.namn}
                ålder={pet.ålder}
                djur={pet.djur}
                ras={pet.ras}
                problem={pet.problem}
                deletePet={deletePet}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default App;
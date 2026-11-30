"use strict";

import './App.css';
import Header from './components/Header.jsx';
import pets from './data/data.js';
import PetCard from './components/PetCard.jsx'

function App() {
  return (
    <div>
      <Header />

      <main>
        <h2>Dagens patienter</h2>
        <button id="addPetButton">+ Lägg till djur</button>

        <div className="PetListDiv">
          {pets.map(function (pet) {
            return (
              <PetCard
                key={pet.id}
                namn={pet.namn}
                ålder={pet.ålder}
                djur={pet.djur}
                ras={pet.ras}
                problem={pet.problem}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default App;
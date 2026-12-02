"use strict";

import './App.css';
import Header from './components/Header.jsx';
import pets from './data/data.js';
import PetCard from './components/PetCard.jsx';
import { useState } from 'react';
import PetForm from './components/PetForm.jsx';



function App() {

  // useStates
  const [petList, setPetList] = useState(pets);
  const [selectedPet, setSelectedPet] = useState(null);

  // delete a pet from the list
  function deletePet(id) {
    const updatedList = petList.filter(function (pet) {
      return pet.id !== id;
    });

    setPetList(updatedList);

    if (selectedPet !== null && selectedPet.id === id) {
      cancelEditMode();
    }
  }

  // add new pet to list
  function addPet(newPet) {
    let highestId = 0;

    for (let i = 0; i < petList.length; i++) {
      if (petList[i].id > highestId) {
        highestId = petList[i].id;
      }
    }

    newPet.id = highestId + 1;
    setPetList([...petList, newPet])
  }

  // edit pet (fills the form with right infomation)
  function editPet(id) {
    const petToEdit = petList.find(function (pet) {
      return pet.id === id;
    });

    setSelectedPet(petToEdit);
  }


  function updatePet(updatedPet) {
    const updatedList = petList.map(function (pet) {
      if (pet.id === updatedPet.id) {
        return updatedPet;
      } else {
        return pet;
      }
    });

    setPetList(updatedList);
  }


  function cancelEditMode() {
    setSelectedPet(null);
  }



  return (
    <div>
      <Header />

      <main>
        <PetForm
          addPet={addPet}
          selectedPet={selectedPet}
          updatePet={updatePet}
          cancelEditMode={cancelEditMode}
        />

        <h2>Dagens patienter ({petList.length})</h2>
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
                editPet={editPet}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default App;
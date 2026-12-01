"use strict";

import { useState } from 'react';

function PetForm() {

    const [animal, setAnimal] = useState("Hund");
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [breed, setBreed] = useState("");
    const [visit, setVisit] = useState("");

    function handleChange(event) {
        setAnimal(event.target.value);
    }

    function handleSubmit(event) {
        event.preventDefault();

        const newPet = {
            namn: name,
            ålder: Number(age),
            djur: animal,
            ras: breed,
            problem: visit
        };

        console.log(newPet);
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="petFormDiv">
                <h2>Lägg till ett djur</h2>
            </div>

            <div className="inputArea">
                <label htmlFor="name">Djurets namn </label>
                <input type="text" id="name"
                    value={name}
                    onChange={function (event) {
                        setName(event.target.value);
                    }} />
            </div>

            <div className="inputArea">
                <label htmlFor="age">Ålder </label>
                <input type="number" id="age"
                    value={age}
                    onChange={function (event) {
                        setAge(event.target.value);
                    }}
                />
            </div>

            <div className="DivFlex">
                <div className="inputArea">
                    <label htmlFor="petType">Djurtyp:  </label>

                    <select id="petType" value={animal} onChange={handleChange}>
                        <option value="Hund">Hund</option>
                        <option value="Katt">Katt</option>
                        <option value="Kanin">Kanin</option>
                        <option value="Fågel">Fågel</option>
                    </select>
                </div>
            </div>

            <div className="inputArea">
                <label htmlFor="breed">Ras: </label>
                <input type="text" id="breed"
                    value={breed}
                    onChange={function (event) {
                        setBreed(event.target.value);
                    }}
                />
            </div>

            <div className="inputArea">
                <label htmlFor="visit">Anledning för besök: </label>
                <input type="text" id="visit"
                    value={visit}
                    onChange={function (event) {
                        setVisit(event.target.value);
                    }}
                />
            </div>

            <div className="formButtons">
                <button type="submit" id="addPetToList">
                    Lägg till djur
                </button>

                <button type="submit" id="savePetChanges">
                    Spara ändringar
                </button>

                <button type="button" id="cancelPetForm">
                    Avbryt
                </button>
            </div>
        </form>
    );
}

export default PetForm;
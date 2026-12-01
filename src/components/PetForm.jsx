"use strict";

import { useState } from 'react';

function PetForm(props) {

    const [animal, setAnimal] = useState("Hund");
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [breed, setBreed] = useState("");
    const [visit, setVisit] = useState("");

    function handleChange(event) {
        setAnimal(event.target.value);
    }


    function validateForm() {
        if (name.trim() === "") {
            alert("Du måste ange ett namn.");
            return false;
        }

        if (age === "" || Number(age) < 0) {
            alert("Du måste ange en giltig ålder.")
            return false;
        }

        if (breed.trim() === "") {
            alert("Du måste ange en ras.");
            return false;
        }

        if (visit.trim() === "") {
            alert("Du måste ange en anledning för ditt besök.");
            return false;
        }

        return true;
    }


    function handleSubmit(event) {
        event.preventDefault();

        if (validateForm() === false) {
            return;
        }

        const newPet = {
            namn: name,
            ålder: Number(age),
            djur: animal,
            ras: breed,
            problem: visit
        };

        props.addPet(newPet);
        resetForm();
    }

    function resetForm() {
        setName("");
        setAge("");
        setAnimal("Hund");
        setBreed("");
        setVisit("");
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
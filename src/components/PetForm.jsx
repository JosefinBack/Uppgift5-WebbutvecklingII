"use strict";

import { useState, useEffect } from 'react';

function PetForm(props) {

    // useState
    const [animal, setAnimal] = useState("Hund");
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [breed, setBreed] = useState("");
    const [visit, setVisit] = useState("");


    useEffect(function () {

        if (props.selectedPet !== null) {
            setName(props.selectedPet.namn);
            setAge(props.selectedPet.ålder);
            setAnimal(props.selectedPet.djur);
            setBreed(props.selectedPet.ras);
            setVisit(props.selectedPet.problem);
        } else {
            setName("");
            setAge("");
            setAnimal("Hund");
            setBreed("");
            setVisit("");
        }

    }, [props.selectedPet]);


    // Functions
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

        if (props.selectedPet !== null) {
            newPet.id = props.selectedPet.id;
            props.updatePet(newPet);
        } else {
            props.addPet(newPet);
        }

        resetForm();
    }

    function resetForm() {
        setName("");
        setAge("");
        setAnimal("Hund");
        setBreed("");
        setVisit("");

        props.cancelEditMode();
    }


    return (
        <form onSubmit={handleSubmit}>

            <div id="formHeader">
                <h3>Lägg till eller redigera ett djur</h3>
            </div>
            <div id="formWrapper">
                <div className="formTopRow">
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

                    <div>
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

                </div>

                <div className="formBottomRow">
                    <div className="inputArea">
                        <label htmlFor="visit">Anledning för besök: </label>
                        <input type="text" id="visit"
                            value={visit}
                            onChange={function (event) {
                                setVisit(event.target.value);
                            }}
                        />
                    </div>

                    <div className="buttonsOnPageDiv">
                        {props.selectedPet === null &&
                            <button type="submit" id="addPetToList" className="buttonsOnPage">
                                Lägg till djur
                            </button>
                        }

                        {props.selectedPet !== null &&
                            <button type="submit" id="savePetChanges" className="buttonsOnPage">
                                Spara ändringar
                            </button>
                        }

                        <button type="button" id="cancelPetForm" className="buttonsOnPage" onClick={resetForm}
                        >
                            Rensa formulär
                        </button>
                    </div>
                </div>
            </div>
        </form>
    );
}

export default PetForm;
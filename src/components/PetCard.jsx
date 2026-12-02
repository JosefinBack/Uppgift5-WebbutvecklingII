"use strict";

function PetCard(props) {

    let petIcon = "";

    if (props.djur === "Hund") {
        petIcon = "dog.png";
    } else if (props.djur === "Katt") {
        petIcon = "cat.png";
    } else if (props.djur === "Kanin") {
        petIcon = "rabbit.png";
    } else if (props.djur === "Fågel") {
        petIcon = "bird.png";
    }


    return (
        <div className="petCard">
            <div className="petCardHeader">
                <img
                    src={import.meta.env.BASE_URL + "images/" + petIcon}
                    alt={props.djur}
                    className="petIcon"
                />
                <h3>Namn: {props.namn}</h3>
            </div>

            <div className="petCardInfo">
                <p>Ålder: {props.ålder}</p>
                <p>Djur: {props.djur}</p>
                <p>Ras: {props.ras}</p>
            </div>

            <div className="petVisit">
                <p>Anledning till besök: {props.problem}</p>
            </div>

            <div className="buttonsOnPageDiv">
                <button className="buttonsOnPage deleteButton"
                    onClick={function () {
                        if (confirm("Är du säker på att du vill radera " + props.namn + "?")) {
                            props.deletePet(props.id);
                        }

                    }}>
                    Radera
                </button>

                <button className="buttonsOnPage editButton"
                    onClick={function () {
                        props.editPet(props.id);
                    }}
                >
                    Redigera
                </button>
            </div>
        </div>
    );
}

export default PetCard;
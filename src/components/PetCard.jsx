"use strict";

function PetCard(props) {
    return (
        <div className="petCard">
            <div className="DivFlex">
                <p>Namn: {props.namn}</p>
            </div>

            <div className="DivFlex">
                <p>Ålder: {props.ålder}</p>
                <p>Djur: {props.djur}</p>
                <p>Ras: {props.ras}</p>
            </div>

            <p>Anledning till besök: {props.problem}</p>

            <div className="petCardButtonDiv">
                <button className="petCardButton deleteButton"
                    onClick={function () {
                        if (confirm("Är du säker på att du vill radera " + props.namn + "?")) {
                            props.deletePet(props.id);
                        }

                    }}>
                    Radera
                </button>

                <button className="petCardButton editButton"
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
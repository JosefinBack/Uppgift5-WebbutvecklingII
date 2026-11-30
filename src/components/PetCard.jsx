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
                <button className="petCardButton">
                    Radera
                </button>

                <button className="petCardButton">
                    Redigera
                </button>
            </div>
        </div>
    );
}

export default PetCard;
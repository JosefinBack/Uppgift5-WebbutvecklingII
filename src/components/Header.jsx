"use strict";

function Header() {
    return (
        <header>
            <h1>Västerängs veterinärklinik</h1>
            <img className="headerIMG"
                src={import.meta.env.BASE_URL + "images/" + "headerAnimals.png"}
                alt=""
            />

        </header>
    );
}

export default Header;
// fetch = Function used for making HTTP request to fetch resorces.
//         (JSON style data, images, files)
//          Simpliflies asynchronous data fetching in JavaScript and 
//           used for interacting with APIs to retrieve and send 
//           data asynchronous over the web
//           fetch(url, {options})

// fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
// .then(response => {
//     if(!response.ok){
//         throw new Error("Couldn't found!");
//     }
//     return response.json(); 
// })
// .then(data => console.log(data.name))
// .catch(error => console.error(error));

// USING Async/Await


fetchData();
async function fetchData(){
    try {

        const pokemonName = document.getElementById("pokemonName").value.toLowerCase(); 
        const response  = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        if(!response.ok){
            throw new Error("Could not found the resources");

        }

        const data  = await response.json();
        const pokemonSprite = data.sprites.front_default;
        const imgElement = document.getElementById("pokemonSprite");

        imgElement.src = pokemonSprite;
        imgElement.style.display = "block";
    }
    catch(error){
        console.error(error);
    }
}
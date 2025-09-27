const gameContainer = document.getElementById("game-container");
const scoreDisplay = document.getElementById("gscore-display");

const colors = [ `red`,`yellow`,`green`,`purple`,`blue`,`pink`,`black`,`white`];
let score = 0 ;

function createColorBox(color){
    const box = document.createElement("div");
    box.classList.add("color-box");
    box.style.backgroundColor=color;
    box.addEventListener("click",checkColor);
    gameContainer.appendChild(box);
    return box;

}

function checkColor(event){
    clickedBox =event.target;
    const randomColor= colors[Math.floor(Math.random()*colors.length)];
    if (clickedBox.style.backgroundColor===randomColor){
        score++
        scoreDisplay.textContent = `Score : ${score}`
        alert("👍 Yay you guess the right color 👍");

    }
    else {
    alert(`💔 oops.. try again .. right color is ${randomColor}`);

    }
   
}
for ( let i =0 ; i< colors.length ; i++){
    createColorBox(colors[i])
}
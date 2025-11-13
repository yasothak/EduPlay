// SPACE GAME
function checkShape(choice){
  if(choice === "star") alert("🌟 Correct!");
  else alert("❌ Try again!");
}

// JUNGLE MATH
let a = Math.floor(Math.random()*10);
let b = Math.floor(Math.random()*10);
document.getElementById("mathQ").innerText = `${a} + ${b} = ?`;

function checkMath(){
  let ans = document.getElementById("mathAnswer").value;
  if(ans == a+b) alert("🐵🍌 Correct!");
  else alert("❌ Try again");
}

// OCEAN GAME
function pick(c){
  if(c=="blue") alert("🐬 Correct!");
  else alert("❌ Try again!");
}

// ALPHABET
function alpha(c){
  if(c=="A") alert("🍭 Correct!");
  else alert("❌ Try again");
}
// Animal
function animal(a){
  if(a=="cow") alert("🐄 Moo Moo!");
  else if(a=="chicken") alert("🐔 Cluck Cluck!");
  else alert("🐑 Baa Baa!");
}

// Vehicles
function vehicle(v){
  if(v=="helicopter") alert("🚁 Correct!");
  else alert("❌ Try again!");
}

// Fruit falling animation
let fruit = document.getElementById("fruit");
let pos = 0;
fruit.onclick = () => alert("🍎 Good catch!");

setInterval(() => {
  pos += 5;
  fruit.style.top = pos + "px";
  if(pos > 300) pos = 0;
}, 120);

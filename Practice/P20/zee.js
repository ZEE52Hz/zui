document.getElementById("theme-toggle").addEventListener("click", ()=>{
    document.body.classList.toggle("theme")
})

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const seatInput = document.getElementById("seat");
const noteInput = document.getElementById("note");
const sendEmailInput = document.getElementById("sendEmail");
const form = document.getElementById("form");
form.addEventListener("submit", (event)=>{
  const name = nameInput.value.trim(); // text the user typed
  const email = emailInput.value.trim();
  const seats = seatInput.value; // selected option ("1", "2", "3", "4")
  const note = noteInput.value.trim(); // textarea text
  const message = [
    "Gate Pass",
    "Name: " + name,
    "Seats: " + seats,
    "Note: " + note ,
    "With email of" + email
  ].join("\n");
  alert(message) 
})
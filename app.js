let btn = document.querySelector("button");
let inp1 = document.querySelector(".inp1");
let inp2 = document.querySelector(".inp2");
let copy1 = document.querySelector(".copy1");
let copy2 = document.querySelector(".copy2");

let char = ["a", "b", "c", "d,", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "U", "S", "T", "U", "V", "W", "X", "Y", "Z", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "!", "@", "#", "$", "%", "^", "&", "*", "-", "_", "=", "+","/", "?"];

let length = 12; 

btn.addEventListener("click", function () {
   
    generatePassword(inp1);
    generatePassword(inp2);

})

function generatePassword(inp) {
    let password = "";

    for (let i = 0; i < length; i++) {
        let random = Math.floor(Math.random() * char.length);

        password += char[random]
    }

    inp.value = password

}

copy1.addEventListener("click", () => {
    copyPassword(inp1);
})

copy2.addEventListener("click", () => {
    copyPassword(inp2);
})

function copyPassword(inp) {

    inp.select();
    navigator.clipboard.writeText(inp.value);
    
}
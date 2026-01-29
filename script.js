// Character Count Application

let character = prompt("Please enter a character : ");

let text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, 1234. Ut enim ad minim veniam, quis nostrud exercipsum ullamco laboris nisi ut aliquip ex ea commodo consequat? Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur (excepteur sint occaecat). Cupidatat non proident, 567, sunt in culpa qui officia deserunt mollit anim id est laborum - cras justo odio! Curabitur & felis bibendum: 89% viverra mauris? Phasellus #elementum, sem at 'accumsan' pellentesque, neque 12/34 lorem varius leo, nec efficitur mi lorem sed urna.";

function countCharacter(char){
    if (char === null) {
        alert("Operation Cancelled !");
        return;
    } else if(char.trim() == "" || char.length > 1){
        alert("The input is either empty, whitespace, or contains more than one character.");
        return;
    } else {
        let count = 0;
        for(let i = 0; i < text.length; i++){
            if (char.toLowerCase() === text.charAt(i).toLowerCase()) {
                count++
            }
        }
        if (count > 0) {
            alert(`The total count of character '${char.toLowerCase()}' is ${count}.`);
        } else {
            alert(`The character '${char}' does not exist in the text!`);
        }
    }   
}

countCharacter(character);
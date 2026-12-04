// console.log("Hello World!")



// recommend to read!: 
// https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_went_wrong#:~:text=Working%20through%20the%20logic
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random
function getComputerChoice (num_to_randomized){
    let resultComputer = Math.floor((Math.random() * num_to_randomized) + 1);

    if(resultComputer === 1){
        return "Rock";
    }else if(resultComputer === 2){
        return "Paper";
    }else if(resultComputer === 3){
        return "Scissor";
    }else{
        return "Oh oh, we have a problem...";
    };
}
// testing
// console.log(getComputerChoice(3));
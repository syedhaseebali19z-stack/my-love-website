const message =
"Dear Love ❤️\n\nHappy 1st August!\n\nThank you for making my life beautiful. Every smile of yours makes my day brighter. Every moment with you is my favorite memory.\n\nI promise to love, respect and support you always.\n\nI Love You Forever ❤️";

let i=0;

function type(){

if(i<message.length){

document.getElementById("typing").innerHTML+=message.charAt(i);

i++;

setTimeout(type,45);

}

}

type();

function surprise(){

alert("🌹 You are the best thing that ever happened to me ❤️\n\nHappy 1st August My Love 💖");

}
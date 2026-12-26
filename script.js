let timeLeft=25 * 60;
let interval=null;
let currentDuration =25*60;
const timer = document.getElementById("timer");
const startButton = document.getElementById("start");
const pauseButton = document.getElementById("pause");
const resetButton = document.getElementById("reset");
const progress =document.getElementById("progress");

function updateTimer(){
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60 ;

    timer.textContent =
        String(minutes).padStart(2,"0")+ ":"+
        String(seconds).padStart(2,"0");

    let percentage=timeLeft/currentDuration;
    let degrees= percentage*360;

    progress.style.background=
        `conic-gradient(#b87952 ${degrees}deg, #e8dccd 0deg)`
}
function startTimer(){
    if (interval !== null|| timeLeft <=0) return;
    interval = setInterval(function(){
        timeLeft--;
        updateTimer();

        if (timeLeft<=0){
            pauseTimer();
            alert("Odaklanma süresi tamamlandı!");
        }

    },1000);
}
function pauseTimer(){
    clearInterval(interval);
    interval= null;

}
function resetTimer(){
    pauseTimer();
    timeLeft=currentDuration;
    updateTimer();
}
startButton.addEventListener("click",startTimer);
pauseButton.addEventListener("click",pauseTimer);
resetButton.addEventListener("click",resetTimer);

updateTimer();

function changeMode(minutes){
    pauseTimer();
    currentDuration=minutes*60;
    timeLeft=currentDuration;
    updateTimer();
}

document.getElementById("focus").addEventListener("click",() =>{
    changeMode(25);
});

document.getElementById("shortBreak").addEventListener("click",() =>{
    changeMode(5);
});

document.getElementById("longBreak").addEventListener("click",() =>{
    changeMode(15);
});
function clickButton() {
    home += 1;
    console.log("Button clicked!");
    console.log(home);
    homeElement.innerText = home;

}

function clickButton2() {
    away += 1;
    console.log(away);
    awayElement.innerText = away;
}

function clickButton3() {
    home -= 1;
    console.log(home);
    homeElement.innerText = home;
}

function clickButton4() {
    away -= 1;
    console.log(away);
    awayElement.innerText = away;
}

function clickButton5() {
    home += 5
    console.log(home);
    homeElement.innerText = home;
}

function clickButton6() {
    away += 6;
    console.log(away);
    awayElement.innerText = away;
}


let homeElement = document.getElementById("home-score")
let awayElement = document.getElementById("away-score")

let home = 0;
let away = 0;

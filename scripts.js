function getRandomInt(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  // The maximum is exclusive and the minimum is inclusive
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
}


let currentColor = "Blue"
let time = 0
let totalClicks = 0
let totalTime = 0
let avgTime = totalTime / totalClicks
let streak = 0

const resetBtn = document.getElementById("resetBtn")
const strkLabel = document.getElementById("strkLabel")

let clicked = false

let t0 = null;
let t1 = null

function onClick(color) {
    clicked = true
    t1 = Date.now();
    if (t0 == null) {
        t0 = t1
    }
    const duration = t1 - t0;

    if (color == currentColor) {
        streak += 1
        time = 0

        var rng = getRandomInt(1000, 10000)
        console.log(rng)
        if (rng <= 5000) {
            currentColor = "Blue"
            document.getElementById("cube").style.fill = currentColor
            
        }   else {
            currentColor = "Red"
            document.getElementById("cube").style.fill = currentColor
        }     

         t0 = Date.now();

        totalTime += duration
        totalClicks += 1

        avgTime = totalTime/totalClicks

    } else {
        streak = 0
    }

    document.getElementById("strkLabel").innerHTML = "Streak: " + streak
    document.getElementById("avgLabel").innerHTML = "Avg Time: " + avgTime + "ms"

}

function reset() {

    totalClicks = 0
    totalTime = 0
    streak = 0
    avgTime = 0
    t0 = null
    t1 = null

    document.getElementById("strkLabel").innerHTML = "Streak: " + streak
    document.getElementById("avgLabel").innerHTML = "Avg Time: " + avgTime + "ms"

}

let currentTheme = 1

function toggleTheme() {

    if (currentTheme == 1) {
        currentTheme = 2
        document.getElementById("themebutton").innerHTML="Light Mode"
        document.getElementById("pageStyle").href="darkmode.css"
    } else {
        currentTheme = 1
        document.getElementById("themebutton").innerHTML="Dark Mode"
        document.getElementById("pageStyle").href="lightmode.css"
    }


}
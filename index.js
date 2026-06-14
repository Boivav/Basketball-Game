let leftcount = document.getElementById("homeCount")
let rightCount = document.getElementById("guestCount")
console.log(leftcount)
let countL = 0
let countR = 0
function one(){
    countL += 1
    leftcount.innerText = countL
}
function two(){
    countL += 2
    leftcount.innerText = countL
}
function three(){
    countL += 3
    leftcount.innerText = countL
}
function oneR(){
    countR += 1
    rightCount.innerText = countR
}
function twoR(){
    countR += 2
    rightCount.innerText = countR
}
function threeR(){
    countR += 3
    rightCount.innerText = countR
}





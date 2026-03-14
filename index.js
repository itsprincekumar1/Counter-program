const value = document.getElementById("counter");
const increase = document.getElementById("increaseBtn");
const decrease = document.getElementById("decreaseBtn");
const reset = document.getElementById("resetBtn");
let count = 0;

increase.onclick = function(){
    count++;
    value.textContent = count;
}
decrease.onclick = function(){
    count--;
    value.textContent = count;
}
reset.onclick = function(){
    count=0;
    value.textContent = count;
}


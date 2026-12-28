const screen = document.querySelector("#screen");
const keys = document.querySelectorAll("button");

function oppend(v) {
    screen.value += v;
}
function clearAll() {
    screen.value="";
}
function del() {
    screen.value=screen.value.slice(0,-1);
}
keys.forEach(k => {
    k.addEventListener("click",()=> {
        const v =k.dataset.v;
        if (v=="C")clearAll();
        else if(v=="del")del();
         else if(v=="=")calculate();
         else oppend(v);
    })
});
function calculate(){
    if(!/^[0-9+\-*/.]+$/.test( screen.value ))return;
    try{
    screen.value = Function("return " +screen.value)();
    }
    catch{
        screen.value="error";
    }

}
document.addEventListener("keydown",e =>{
if("0123456789+-*/.".includes(e.key))append(e.key);
else if (e.key== "Enter")calculate();
else if (e.key== "Backspace")del();
});

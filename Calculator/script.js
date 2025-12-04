const display = document.getElementById("display");

function appendToDisplay(input)
{
    display.innerText+= input;
}

function clearDisplay(){
    display.innerText="";
}
function calculateResult(){
    try{
    display.innerText=eval(display.innerText);
    }
    catch{
        display.innerHTML="Error";
    }
}

function clearLastElement(){
    display.innerHTML=display.innerHTML.slice(0,-1)
}


//keyborad supprt
document.addEventListener("keydown",function(event)
{

    const key = event.key;

if(/[\d+\-*/.]/.test(key))

{
    appendToDisplay(key);
}
if(key == "Enter")
{
    calculateResult();t
}
if(key === "Backspace")
{
    clearLastElement();
}
if(key === "Escape")
{
    clearDisplay();
}
}
);
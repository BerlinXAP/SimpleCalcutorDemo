let searchbar = document.getElementById("searchbar");
searchbar.innerText="";
let buttons = document.querySelectorAll('[data-num]');
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        let value = btn.dataset.num;
        let lastchar= searchbar.innerText.slice(-1);
        if(["+","-","*","/"].includes(value)){
            if(["+","-","*","/"].includes(lastchar)){
            searchbar.innerText=searchbar.innerText.slice(0,-1);
        }
    }
    searchbar.innerText += value;
    });
});

let clear = document.getElementById("clear");
clear.addEventListener('click',()=>{
    searchbar.innerText="";
})
const delet = document.getElementById("delete");
delet.addEventListener('click',()=>{
     searchbar.innerText = searchbar.innerText.slice(0, -1);
})
let equals = document.getElementById("equals");
equals.addEventListener('click',()=>{
    searchbar.innerText=eval(searchbar.innerText);
})

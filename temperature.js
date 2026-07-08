const button = document.getElementById(`sub`);
const result = document.getElementById(`result`);
const radio1 = document.getElementById(`rad1`);
const radio2 = document.getElementById(`rad2`);

function converted (){
    let input = Number(document.getElementById(`inp`).value);
    radio2.checked ? result.textContent = (5/9 * (input - 32)).toFixed(2) + ` C` : 
    result.textContent = (9/5 * input + 32).toFixed(2) + ` F` ;
    
}
export function cambiarColor(colorInp, btnAplicar, parrafo){
  btnAplicar.addEventListener("click",() =>{
    let color = colorInp.value;
    parrafo.style.backgroundColor = color;
  })
}
export function invertirPalabra(inpPalabra, btnInv, resultadoInv){
  btnInv.addEventListener("click", () => {
    let texto = inpPalabra.value;
    let invertido = "";

    for(let i = texto.length - 1; i >= 0; i--){
      invertido += texto[i];
    }
    resultadoInv.textContent = invertido;
  })
}
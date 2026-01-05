export function ejercicio1(palabraInp, numeroInp, btn, resultado) {
  btn.addEventListener("click", () => {
    resultado.innerHTML = ``;

    let numero = parseInt(numeroInp.value)
    let acc = "";

    for (let i = 0; i < numero; i++) {
      acc += `<span>${palabraInp.value}</span>`
    }
    resultado.innerHTML = acc;
  })
}

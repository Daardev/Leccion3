export function calcularResultados(numero1,numero2, btnCalcular, resultadoSuma){
  btnCalcular.addEventListener("click", () =>{
    let n1 = parseInt(numero1.value);
    let n2 = parseInt(numero2.value);
    let sumar = n1 + n2;
    let resta = n1 - n2;
    let mult = n1 * n2;
    let div = n1 / n2;
    let resultado = (n1+n2) + (n1-n2) + (n1*n2) + (n1/n2);

    resultadoSuma.innerHTML = `
      <li>${n1} + ${n2} = ${sumar}</li>
      <li>${n1} - ${n2} = ${resta}</li>
      <li>${n1} * ${n2} = ${mult}</li>
      <li>${n1} / ${n2} = ${div}</li>
      <span>La suma de los resultados es: ${resultado}</span>
    `
  })
}
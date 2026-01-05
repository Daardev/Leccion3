import { ejercicio1 } from "./ejercicio1.js";
import { cambiarColor } from "./ejercicio2.js"
import { calcularResultados } from "./ejercicio3.js";
import { invertirPalabra } from "./ejercicio4.js";

const palabraInp = document.getElementById("palabra");
const numeroInp = document.getElementById("numero");
const btn = document.getElementById("repetir");
const resultado = document.getElementById("resultado");

ejercicio1(palabraInp, numeroInp, btn, resultado);

//ejercicio2
const colorInp = document.getElementById("color");
const btnAplicar = document.getElementById("aplicar")
const parrafo = document.getElementById("parrafo")

cambiarColor(colorInp, btnAplicar, parrafo);

//ejercicio3
const numero1 = document.getElementById("numero1");
const numero2 = document.getElementById("numero2");
const btnCalcular = document.getElementById("calcular");
const resultadoSuma = document.getElementById("resultadoCalculos")

calcularResultados(numero1, numero2, btnCalcular, resultadoSuma);

//Ejercicio4
const inpPalabra = document.getElementById("palabraInv");
const btnInv = document.getElementById("btnInv");
const resultadoInv = document.getElementById("resultadoInv");

invertirPalabra(inpPalabra, btnInv, resultadoInv);
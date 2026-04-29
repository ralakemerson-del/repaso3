let numero = document.getElementById("numero")
let boton = document.getElementById("boton")
let boton2 = document.getElementById("boton2")
let contador=0

boton.addEventListener("click",resultado)

function resultado(){

    contador++
    
    numero.textContent=contador
}
boton2.addEventListener("click",resultado2)

function resultado2(){

    contador--
    
    numero.textContent=contador
}

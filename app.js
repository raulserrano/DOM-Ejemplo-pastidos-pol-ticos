// Declaración de variables

let boton = document.querySelector('#boton');
let partido = document.querySelector('#partido');
let color = document.querySelector('#color');
let cuerpo = document.querySelector('#cuerpo');
let cabecera = document.querySelector('#cabecera');

// Eventos

boton.addEventListener('click',fboton)


// Funciones

function fboton(e){
    e.preventDefault()
    // Validación
    let patron = /^[A-Z]+$/

    if (!patron.test(partido.value)){
        alert('DEBE INTRODUCIR UNA CADENA EN MAYÚSCULAS')
        partido.focus()
        return
    }

    // if (color.value=='#000000'){
    //     alert('DEBE SELECCIONAR UN COLOR')
    //     return
    //}
    
    // Creación de elementos
    let bloque = document.createElement('div')
    bloque.classList.add('partido')

    cuerpo.append(bloque)

    let titulo = document.createElement('h3')
    titulo.innerText=partido.value
    bloque.append(titulo)
    partido.value=''
    partido.focus()
    bloque.style.backgroundColor=color.value

    let botoni = document.createElement('button')
    botoni.addEventListener('click',fbotoni)
    botoni.innerText='-'
    bloque.append(botoni)

    let num = document.createElement('span')
    num.innerText='0'
    bloque.append(num)
    
    let botond = document.createElement('button')
    botond.addEventListener('click',fbotond)
    botond.innerText='+'
    bloque.append(botond)

    // Funciones

    function fbotoni(e){
         e.target.nextSibling.innerText--
         recuento()
    }
    function fbotond(e){
         e.target.previousSibling.innerText++
         recuento()
    }

    function recuento(){

        let partidos = document.querySelectorAll('div');

        let max = 1
        let ganadores = ''

        partidos.forEach((p)=>{
            if(p.children[2].innerText > max){
                max = p.children[2].innerText
            }
        })
        partidos.forEach((p)=>{
            if(p.children[2].innerText == max){
                ganadores =  ganadores + ' ' + p.children[0].innerText
            }
        })

        console.log(ganadores);

    }

}
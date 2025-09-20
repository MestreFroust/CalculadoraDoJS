function somar(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    

    const valor1 = parseInt(numero1)
    const valor2 = parseInt(numero2)

    if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "<i> Digite um valor querido! </i>"
        return;
    }

    const resultado = valor1 + valor2
    
    
    console.log(resultado)
    
    window.document.getElementById("resultado").innerHTML = `${resultado}`
}

// subtrair

function subtrair(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value
    const valor1 = parseInt(numero1)
    const valor2 = parseInt(numero2)
    if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "<i> Digite um valor querido! </i>"
        return;
    }
    const resultado = valor1 - valor2
    console.log(resultado)
    window.document.getElementById("resultado").innerHTML = `${resultado}`
}
// vezes


function vezes(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value
    const valor1 = parseInt(numero1)
    const valor2 = parseInt(numero2)
    if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "<i> Digite um valor querido! </i>"
        return;
    }
    const resultado = valor1 * valor2
    console.log(resultado)
    window.document.getElementById("resultado").innerHTML = `${resultado}`
}
// dividir

function dividir(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value
    const valor1 = parseInt(numero1)
    const valor2 = parseInt(numero2)
    if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "<i> Digite um valor querido! </i>"
        return;
    }
    const resultado = valor1 / valor2
    console.log(resultado)
    window.document.getElementById("resultado").innerHTML = `${resultado}`
}
 
// Resto da divisão
function resto(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value
    const valor1 = parseInt(numero1)
    const valor2 = parseInt(numero2)
    if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "<i> Digite um valor querido! </i>"
        return;
    }
    const resultado = valor1 % valor2
    console.log(resultado)
    window.document.getElementById("resultado").innerHTML = `${resultado}`
}

// Potencia
function pt(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value
    const valor1 = parseInt(numero1)
    const valor2 = parseInt(numero2)
    if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "<i> Digite um valor querido! </i>"
        return;
    }
    const resultado = valor1 ** valor2
    console.log(resultado)
    window.document.getElementById("resultado").innerHTML = `${resultado}`
}
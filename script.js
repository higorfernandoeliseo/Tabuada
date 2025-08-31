function gerar_tabuada() {

    var numero = document.querySelector('input#txtnumero')
    var tabuada = document.querySelector('select#tabuada')

    if (numero.value == '') {
        alert("Por favor, digite um numero!")
    } else {

        var num = Number(numero.value)

        tabuada.innerHTML = ''

        for(var i = 1; i <= 10; i++) {

            tabuada.innerHTML += `<option value="${num * i}">${num} x ${i} = ${num * i}</option>`

        }

    }

}
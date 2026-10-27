const nose = document.getElementById("mainc");

const API = 'la api bro';

fetch(API)
.then(respuesta => {
      if (!respuesta.ok){
        throw new Error(`Error con el servidor: ${respuesta.status}`);

    }
    return respuesta.json();
})
.then (datos => {
    nose.innerHTML= '';

    datos.forEach
})
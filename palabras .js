
let textarea = document.getElementById("textarea");
let palabrasCONTADAS = document.getElementById("palabras");
let letrasCONTADAS = document.getElementById("letras");

let palabras_maximas = 100;
let palabras_medianas = 50;
let caracteres_maximos = 500;
let caracteres_medianos = 250;

function contador() {

    var texto = textarea.value; 


    let caracter = 0;
    let i = 0;

    while (i < texto.length) {
        if (texto[i] !== ' ' && texto[i] !== '\n' && texto[i] !== '\t') { 
            caracter++;
        }
        i++;
    }

    const potencialPalabras = texto.split(/\s+/);

    let palabrasContadas = 0; 

    potencialPalabras.forEach(palabra => {
        
        if (palabra.length > 0) {
            palabrasContadas++;
        }
    });


    palabrasCONTADAS.innerHTML = `${palabrasContadas} Palabras:`;
    
    letrasCONTADAS.innerHTML = `${caracter} Letras:`;


    let palabra_color = "bajo";
    
    if (palabrasContadas >= palabras_medianas && palabrasContadas < palabras_maximas) {
        palabra_color = "mediano";
    } else if (palabrasContadas >= palabras_maximas) {
        palabra_color = "alto";
    }
    
    palabrasCONTADAS.className = palabra_color; 

    
    let caracteres_color = "bajo";
    
    if (caracter >= caracteres_medianos && caracter < caracteres_maximos) {
        caracteres_color = "mediano";
    } else if (caracter >= caracteres_maximos) {
        caracteres_color = "alto";
    }
    
    letrasCONTADAS.className = caracteres_color;
}

contador();
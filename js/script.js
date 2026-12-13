const imagenes = document.querySelectorAll('.galeria img');

const lightbox = document.getElementById('lightbox');

const lightboxImg = document.getElementById('lightbox-img');

const cerrar = document.querySelector('.cerrar');

let indiceActual = 0;

imagenes.forEach((imagen, indice) => {

    imagen.addEventListener('click', () => {

        indiceActual = indice;

        lightbox.style.display = 'flex';

        lightboxImg.src = imagen.src;

    });

});

cerrar.addEventListener('click', () => {

    lightbox.style.display = 'none';

});

lightbox.addEventListener('click', (e) => {

    if(e.target === lightbox){

        lightbox.style.display = 'none';

    }

});

function mostrarImagen(indice){

    lightboxImg.src = imagenes[indice].src;

}

const anterior = document.querySelector('.anterior');

const siguiente = document.querySelector('.siguiente');

anterior.addEventListener('click', () => {

    indiceActual--;

    if(indiceActual < 0){

        indiceActual = imagenes.length - 1;
    }

    mostrarImagen(indiceActual);

});

siguiente.addEventListener('click', () => {

    indiceActual++;

    if(indiceActual >= imagenes.length){

        indiceActual = 0;
    }

    mostrarImagen(indiceActual);

});
document.addEventListener('keydown', (e) => {

    if(lightbox.style.display === 'flex'){

        if(e.key === 'ArrowLeft'){

            indiceActual--;

            if(indiceActual < 0){

                indiceActual = imagenes.length - 1;
            }

            mostrarImagen(indiceActual);
        }

        if(e.key === 'ArrowRight'){

            indiceActual++;

            if(indiceActual >= imagenes.length){

                indiceActual = 0;
            }

            mostrarImagen(indiceActual);
        }

        if(e.key === 'Escape'){

            lightbox.style.display = 'none';
        }

    }

});
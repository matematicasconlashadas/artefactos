'use strict';
// Dirección de la base de datos gratuita de Firebase (Realtime Database). Sin ella, el juego funciona igual menos el modo «Pizarra y tablets».
const DIRECTO={url:'https://mision-pixel-default-rtdb.europe-west1.firebasedatabase.app',ns:''};
// Imágenes propias. Mientras falte una, el juego usa su dibujo. Claves: portada, mundo1…mundo8, glitch, trofeo.
const IMAGENES={portada:'img/portada.jpg',glitch:'img/glitch.png',trofeo:'img/trofeo.png'};
for(let i=1;i<9;i++)IMAGENES['mundo'+i]=`img/mundo${i}.jpg`;

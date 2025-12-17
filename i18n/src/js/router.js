import { listImg, peliculasViews, detalles, favoritos, aboutViews } from "./vistas.js";

const view = document.getElementById('listPeliculas');
const urlApi = 'http://localhost:3000/db.json'; // Ajusta a tu endpoint real

export function router() {
    const hash = window.location.hash || '#/';
    view.innerHTML = ""; // Limpiar antes de cargar

    if (hash === '#/') listImg(view);
    else if (hash === '#peliculas') peliculasViews(view, urlApi);
    else if (hash === '#about') aboutViews(view);
    else if (hash.startsWith('#peliculaDetalle/')) detalles(hash.split('/')[1], view, urlApi);
    else if (hash.startsWith('#lista')) favoritos(hash.split('/')[1], view, urlApi);
}

window.addEventListener('hashchange', router);
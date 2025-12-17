import { updateContent } from "./main.js";
function updateMsgCount(count) {
    userState.messages = count;
    updateContent();
}
// VISTA INICIO
export function listImg(view) {
    view.innerHTML = `
        <div class="p-5 mb-4 rounded-3 bg-dark border-bottom border-primary text-center">
            <h1 data-i18n="hero.title" class="display-4 fw-bold text-primary"></h1>
            <p data-i18n="hero.subtitle" class="fs-4 text-secondary"></p>
        </div>`;
}

// VISTA CATÁLOGO
export function peliculasViews(view, url) {
    fetch(url).then(res => res.json()).then(data => {
        const peliculas = data.peliculas || data;
        view.innerHTML = `
            <h2 class="text-light mb-4" data-i18n="titles.movies"></h2>
            <div class="row row-cols-1 row-cols-md-4 g-4">
                ${peliculas.map(p => `
                    <div class="col">
                        <div class="card h-100 bg-dark text-light border-secondary shadow">
                            <img src="${p.url_caratula}" class="card-img-top">
                            <div class="card-body">
                                <h5>${p.titulo}</h5>
                                <p class="small text-secondary"><span data-i18n="movie.genre"></span>: ${p.generos}</p>
                                <a href="#peliculaDetalle/${p.id}" class="btn btn-sm btn-outline-primary" data-i18n="buttons.view"></a>
                            </div>
                        </div>
                    </div>`).join('')}
            </div>`;
        updateContent();
    });
}

// VISTA DETALLES
export function detalles(id, view, url) {
    fetch(url).then(res => res.json()).then(data => {
        const p = data.peliculas.find(item => item.id == id);
        view.innerHTML = `
            <div class="card bg-dark text-white p-4 border-0 shadow-lg">
                <div class="row">
                    <div class="col-md-4"><img src="${p.url_caratula}" class="img-fluid rounded"></div>
                    <div class="col-md-8">
                        <h2>${p.titulo}</h2>
                        <p><strong><span data-i18n="movie.genre"></span>:</strong> ${p.generos}</p>
                        <p>${p.resumen}</p>
                        <div class="mt-4">
                            <a href="#peliculas" class="btn btn-outline-secondary me-2" data-i18n="buttons.back"></a>
                            <a href="#lista/${p.id}" class="btn btn-warning"><i class="bi bi-star"></i> <span data-i18n="buttons.add"></span></a>
                        </div>
                    </div>
                </div>
            </div>`;
        updateContent();
    });
}

// VISTA FAVORITOS
export function favoritos(id, view, url) {
    let favs = JSON.parse(localStorage.getItem('peliculaFavorita')) || [];
    
    if (id) {
        fetch(url).then(res => res.json()).then(data => {
            const movie = data.peliculas.find(p => p.id == id);
            if (movie && !favs.some(f => f.id == id)) {
                favs.push(movie);
                localStorage.setItem('peliculaFavorita', JSON.stringify(favs));
            }
            renderFavs(favs, view);
        });
    } else {
        renderFavs(favs, view);
    }
}

function renderFavs(favs, view) {
    if (favs.length === 0) {
        view.innerHTML = `<p class="alert alert-info" data-i18n="table.empty"></p>`;
        updateContent();
        return;
    }
    view.innerHTML = `
        <h2 data-i18n="titles.favorites" class="text-light mb-3"></h2>
        <div class="table-responsive bg-dark p-3 rounded shadow">
            <table class="table table-dark table-hover">
                <thead>
                    <tr>
                        <th data-i18n="table.title"></th>
                        <th data-i18n="table.rating"></th>
                        <th data-i18n="table.action"></th>
                    </tr>
                </thead>
                <tbody>
                    ${favs.map(f => `
                        <tr>
                            <td>${f.titulo}</td>
                            <td>⭐ ${f.calificacion_imdb}</td>
                            <td><button class="btn btn-sm btn-danger btn-delete" data-id="${f.id}" data-i18n="buttons.delete"></button></td>
                        </tr>`).join('')}
                </tbody>
            </table>
        </div>`;
    updateContent();
}

export function aboutViews(view) {
    view.innerHTML = `
        <div class="p-5 bg-dark text-light rounded border border-secondary">
            <h1 data-i18n="titles.about" class="text-primary"></h1>
            <p data-i18n="hero.subtitle" class="lead"></p>
        </div>`;
    updateContent();
}
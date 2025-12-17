import i18next from "i18next";
import { resources } from "./translations.js";
import { navbar } from "./navbar.js";
import { router } from "./router.js";

// Inicializar i18next con detección de idioma guardado

const savedLanguage = localStorage.getItem('user-lang') || 'es';

let userState = {
    name: "Ana",
    messages: 2
};

i18next.init({
    lng: savedLanguage,
    resources
}, () => {
    document.getElementById('nav').innerHTML = navbar();
    router(); 
    updateContent();
});

// Función para actualizar TODO el DOM
window.updateContent = function() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.innerHTML = i18next.t(key);
    });
    
    // Aplicar dirección RTL/LTR y clase al body para CSS
    const dir = i18next.dir();
    document.documentElement.dir = dir;
    document.documentElement.lang = i18next.language;
    document.body.className = `lang-${i18next.language} dir-${dir}`;
};

// Cambiar idioma y guardar en LocalStorage
window.changeLanguage = function(lng) {
    i18next.changeLanguage(lng, () => {
        localStorage.setItem('user-lang', lng);
        updateContent();
        // Forzamos re-render de la vista actual para actualizar textos dinámicos
        window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
};


// 3. Función principal para actualizar textos en el DOM
export function updateContent() {
    // A. Actualizar textos estáticos (buscando por atributo data-i18n)
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        element.innerHTML = i18next.t(key);
    });

    // B. Actualizar textos con Interpolación (Bienvenida)
    document.getElementById('user-welcome').innerHTML = i18next.t('user.welcome', { name: userState.name });

    // C. Actualizar textos con Pluralización (Mensajes)
    document.getElementById('msg-count').innerHTML = i18next.t('user.messages', { count: userState.messages });
    
    // D. Manejo de RTL (Dirección de lectura)
    updateDirection();
}

// 4. Función para cambiar idioma (Vinculada a los botones)
function changeLanguage(lng) {
    i18next.changeLanguage(lng, () => {
        updateContent();
    });
}

// 5. Utilidad para cambiar dirección (LTR vs RTL) según idioma
function updateDirection() {
    const currentLng = i18next.language;
    const dir = i18next.dir(currentLng); // i18next detecta si es 'rtl' o 'ltr'
    document.documentElement.dir = dir; // Aplicamos al tag <html>
    document.documentElement.lang = currentLng;
}

// 6. Simulación de cambio de datos (para probar plurales)
function updateMsgCount(count) {
    userState.messages = count;
    updateContent();
}

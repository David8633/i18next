export function navbar() {
  return `
    <nav class="navbar navbar-expand-lg navbar-dark bg-black py-3 border-bottom border-primary">
      <div class="container">
        <a class="navbar-brand fw-bold text-primary" href="#/" data-i18n="nav.brand"></a>
        
        <div class="d-flex align-items-center order-lg-last ms-3">
            <select class="form-select form-select-sm bg-dark text-light border-secondary" onchange="changeLanguage(this.value)">
                <option value="es" ${localStorage.getItem('user-lang') === 'es' ? 'selected' : ''}>🇪🇸 ES</option>
                <option value="en" ${localStorage.getItem('user-lang') === 'en' ? 'selected' : ''}>🇺🇸 EN</option>
                <option value="ar" ${localStorage.getItem('user-lang') === 'ar' ? 'selected' : ''}>🇸🇦 AR</option>
            </select>
        </div>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item"><a class="nav-link" href="#/" data-i18n="nav.home"></a></li>
            <li class="nav-item"><a class="nav-link" href="#peliculas" data-i18n="nav.movies"></a></li>
            <li class="nav-item"><a class="nav-link" href="#lista" data-i18n="nav.list"></a></li>
            <li class="nav-item"><a class="nav-link" href="#about" data-i18n="nav.about"></a></li>
          </ul>
        </div>
      </div>
    </nav>`;
}
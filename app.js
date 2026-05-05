const render = () => {
    const appDiv = document.getElementById('app');
    let hash = window.location.hash;

    // Pokud je hash prázdný, přesměruj výchozí stav na #/home
    if (!hash || hash === '#/') {
        window.location.hash = '#/home';
        return;
    }

    let content = '';

    // Podle hashe vlož odpovídající obsah
    switch (hash) {
        case '#/home':
            content = getHomeHtml();
            break;
        case '#/interests':
            content = getInterestsHtml();
            break;
        case '#/skills':
            content = getSkillsHtml();
            break;
        default:
            content = '<h2>404 - Stránka nenalezena</h2>';
    }

    appDiv.innerHTML = content;
};

// Naslouchání na události
window.addEventListener("hashchange", render);
window.addEventListener("load", render);

function afficherPage(page) {
    if(page === 'accueil') {
        document.getElementById('page-accueil').classList.remove('hidden');
        document.getElementById('page-publier').classList.add('hidden');
    } else {
        document.getElementById('page-accueil').classList.add('hidden');
        document.getElementById('page-publier').classList.remove('hidden');
    }
}

function publier() {
    const titre = document.getElementById('titre').value;
    const auteur = document.getElementById('auteur').value;
    const contenu = document.getElementById('contenu').value;

    if(titre && auteur && contenu) {
        const livre = { titre, auteur, contenu, date: new Date().toLocaleDateString() };
        
        // Sauvegarde locale
        let stock = JSON.parse(localStorage.getItem('mes_livres')) || [];
        stock.unshift(livre);
        localStorage.setItem('mes_livres', JSON.stringify(stock));

        // Reset et retour
        document.getElementById('titre').value = '';
        document.getElementById('auteur').value = '';
        document.getElementById('contenu').value = '';
        afficherPage('accueil');
        chargerLivres();
        alert("Bravo ! Votre livre est ajouté.");
    } else {
        alert("Veuillez remplir tous les champs.");
    }
}

function chargerLivres() {
    const conteneur = document.getElementById('liste-livres');
    const stock = JSON.parse(localStorage.getItem('mes_livres')) || [];
    
    if(stock.length === 0) {
        conteneur.innerHTML = "<p class='mt-10 text-gray-400'>Aucun livre pour le moment...</p>";
        return;
    }

    conteneur.innerHTML = '';
    stock.forEach(l => {
        conteneur.innerHTML += `
            <div class="livre-card">
                <h3 class="text-xl font-bold text-indigo-900">${l.titre}</h3>
                <p class="text-sm text-gray-500 mb-2">Par ${l.auteur} • ${l.date}</p>
                <p class="text-gray-700">${l.contenu.substring(0, 100)}...</p>
            </div>
        `;
    });
}

window.onload = chargerLivres;

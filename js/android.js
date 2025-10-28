// Icônes des marques
const brandIcons = {
    'Samsung': 'fas fa-mobile-alt',
    'Huawei': 'fas fa-mobile-alt',
    'Infinix': 'fas fa-mobile-alt',
    'Tecno': 'fas fa-mobile-alt',
    'Xiaomi': 'fas fa-mobile-alt',
    'Oppo': 'fas fa-mobile-alt',
    'Vivo': 'fas fa-mobile-alt',
    'Realme': 'fas fa-mobile-alt'
};

// Charger les marques depuis l'API
async function loadBrands() {
    try {
        const response = await fetch('data/androids.json');
        const data = await response.json();
        
        if (data.data && data.data.length > 0) {
            // Extraire les marques uniques
            const brands = [...new Set(data.data.map(phone => phone.brand))];
            
            // Compter le nombre de modèles par marque
            const brandCounts = {};
            data.data.forEach(phone => {
                brandCounts[phone.brand] = (brandCounts[phone.brand] || 0) + 1;
            });
            
            displayBrands(brands, brandCounts);
        } else {
            document.getElementById('loading').innerHTML = '<p>Aucune marque disponible pour le moment.</p>';
        }
    } catch (error) {
        console.error('Erreur lors du chargement des marques:', error);
        document.getElementById('loading').innerHTML = '<p>Erreur lors du chargement. Veuillez réactualiser la page.</p>';
    }
}

// Afficher les marques
function displayBrands(brands, brandCounts) {
    const brandGrid = document.getElementById('brand-grid');
    brandGrid.innerHTML = '';
    
    brands.sort().forEach(brand => {
        const brandCard = createBrandCard(brand, brandCounts[brand]);
        brandGrid.appendChild(brandCard);
    });
    
    document.getElementById('loading').style.display = 'none';
    document.getElementById('brands-container').style.display = 'block';
}

// Créer une carte de marque
function createBrandCard(brand, count) {
    const card = document.createElement('div');
    card.className = 'brand-card';
    card.onclick = () => {
        window.location.href = `android-brand.html?brand=${encodeURIComponent(brand)}`;
    };
    
    const icon = brandIcons[brand] || 'fas fa-mobile-alt';
    
    card.innerHTML = `
        <i class="${icon}"></i>
        <h3>${brand}</h3>
        <p>${count} modèle${count > 1 ? 's' : ''} disponible${count > 1 ? 's' : ''}</p>
    `;
    
    return card;
}

// Charger les marques au chargement de la page
document.addEventListener('DOMContentLoaded', loadBrands);
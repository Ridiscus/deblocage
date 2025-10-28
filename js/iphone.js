// Configuration WhatsApp - REMPLACEZ PAR VOTRE NUMÉRO
const WHATSAPP_NUMBER = '2250706366303'; // Format: code pays + numéro (ex: 237690123456)

// Charger les iPhones depuis l'API
async function loadIPhones() {
    try {
        const response = await fetch('data/iphones.json');
        const data = await response.json();
        
        if (data.data && data.data.length > 0) {
            displayPhones(data.data);
        } else {
            document.getElementById('loading').innerHTML = '<p>Aucun iPhone disponible pour le moment.</p>';
        }
    } catch (error) {
        console.error('Erreur lors du chargement des iPhones:', error);
        document.getElementById('loading').innerHTML = '<p>Erreur lors du chargement. Veuillez réactualiser la page.</p>';
    }
}

// Afficher les téléphones
function displayPhones(phones) {
    const phoneGrid = document.getElementById('phone-grid');
    phoneGrid.innerHTML = '';
    
    phones.forEach(phone => {
        const phoneCard = createPhoneCard(phone);
        phoneGrid.appendChild(phoneCard);
    });
    
    document.getElementById('loading').style.display = 'none';
    document.getElementById('phones-container').style.display = 'block';
}

// Créer une carte de téléphone
function createPhoneCard(phone) {
    const card = document.createElement('div');
    card.className = 'phone-card';
    
    const services = [];
    if (phone.price_unlock > 0) services.push({name: 'Déblocage Code', price: phone.price_unlock});
    if (phone.price_bypass > 0) services.push({name: 'Bypass iCloud', price: phone.price_bypass});
    if (phone.price_flash > 0) services.push({name: 'Flash', price: phone.price_flash});
    if (phone.price_decode > 0) services.push({name: 'Décodage', price: phone.price_decode});
    
    card.innerHTML = `
        <div class="phone-image">
            ${
                phone.image
                    ? `<img src="${phone.image}"
                alt="${phone.model}" 
                onerror="this.style.display='none';
                this.parentNode.innerHTML='<i class=\'fab 
                fa-apple\'></i>';">`
                            : `<i class="fab fa-apple"></
                i>`
            }
        </div>
        <div class="phone-info">
            <h3>${phone.model}</h3>
            <p class="phone-year"><i class="fas fa-calendar"></i> ${phone.year}</p>
            
            <div class="price-section">
                <h4>Services disponibles :</h4>
                <div class="services-prices">
                    ${services.map(s => `
                        <div class="service-price">
                            <span>${s.name}</span>
                            <span>${formatPrice(s.price)} FCFA</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <button class="btn btn-order" onclick="openOrderModal('${phone.model}', ${JSON.stringify(services).replace(/"/g, '&quot;')})">
                <i class="fas fa-shopping-cart"></i> Commander
            </button>
        </div>
    `;
    
    return card;
}

// Formater le prix
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

// Ouvrir le modal de commande
function openOrderModal(model, services) {
    const modal = document.getElementById('orderModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = `Commander - ${model}`;
    
    let modalContent = `
        <div class="order-form">
            <p style="margin-bottom: 1rem; color: #666;">
                Sélectionnez le service dont vous avez besoin :
            </p>
            <div class="service-selection">
                ${services.map((service, index) => `
                    <label class="service-option">
                        <input type="radio" name="service" value="${service.name}" 
                               data-price="${service.price}" 
                               ${index === 0 ? 'checked' : ''}>
                        <div class="service-option-content">
                            <span class="service-name">${service.name}</span>
                            <span class="service-price">${formatPrice(service.price)} FCFA</span>
                        </div>
                    </label>
                `).join('')}
            </div>
            
            <div style="margin-top: 1.5rem;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">
                    Informations complémentaires (optionnel) :
                </label>
                <textarea id="orderNotes" placeholder="IMEI, état du téléphone, détails supplémentaires..." 
                          style="width: 100%; padding: 0.8rem; border: 1px solid #ddd; border-radius: 8px; 
                                 min-height: 80px; font-family: inherit; resize: vertical;"></textarea>
            </div>
            
            <button class="btn btn-whatsapp" onclick="sendWhatsAppOrder('${model}')" 
                    style="width: 100%; margin-top: 1.5rem; justify-content: center;">
                <i class="fab fa-whatsapp"></i> Envoyer la commande via WhatsApp
            </button>
            
            <p style="margin-top: 1rem; font-size: 0.85rem; color: #666; text-align: center;">
                <i class="fas fa-info-circle"></i> Vous serez redirigé vers WhatsApp pour finaliser votre commande
            </p>
        </div>
    `;
    
    modalBody.innerHTML = modalContent;
    modal.style.display = 'flex';
}

// Envoyer la commande via WhatsApp
function sendWhatsAppOrder(model) {
    const selectedService = document.querySelector('input[name="service"]:checked');
    const notes = document.getElementById('orderNotes').value;
    
    if (!selectedService) {
        alert('Veuillez sélectionner un service');
        return;
    }
    
    const serviceName = selectedService.value;
    const servicePrice = selectedService.getAttribute('data-price');
    
    let message = `🔓 *Nouvelle Commande - iPhone*\n\n`;
    message += `📱 *Modèle:* ${model}\n`;
    message += `🔧 *Service:* ${serviceName}\n`;
    message += `💰 *Prix:* ${formatPrice(servicePrice)} FCFA\n`;
    
    if (notes.trim()) {
        message += `\n📝 *Informations:*\n${notes}\n`;
    }
    
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    closeModal();
}

// Fermer le modal
function closeModal() {
    document.getElementById('orderModal').style.display = 'none';
}

// Gestion du modal
window.onclick = function(event) {
    const modal = document.getElementById('orderModal');
    if (event.target === modal) {
        closeModal();
    }
}

document.querySelector('.close').onclick = closeModal;

// Charger les iPhones au chargement de la page
document.addEventListener('DOMContentLoaded', loadIPhones);
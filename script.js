class DevCardManager {
    constructor(dataUrl, containerId) {
        this.dataUrl = dataUrl;
        this.containerId = containerId;
        this.developers = [];
    }

    async loadData() {
        try {
            const response = await fetch(this.dataUrl);
            this.developers = await response.json();
        } catch (error) {
            console.error('Error loading data:', error);
            this.displayError('Failed to load developer data.');
        }
    }

    createCardHTML(developer) {
        const skillsHTML = developer.skills.map(skill => `<li>${skill}</li>`).join('');
        const imagePath = developer.avatar; 

        return `
            <div class="dev-card">
                <img src="${imagePath}" alt="${developer.name}" class="developer-avatar">
                <h3>${developer.name}</h3>
                <p class="title">${developer.title}</p>
                <ul class="skills">${skillsHTML}</ul>
            </div>
        `;
    }

    displayCards() {
        const container = document.getElementById(this.containerId);
        if (!container) {
            console.error(`Container with id "${this.containerId}" not found.`);
            return;
        }

        if (!this.developers || this.developers.length === 0) {
            this.displayError('No developer data to display.');
            return;
        }

        const cardsHTML = this.developers.map(developer => this.createCardHTML(developer)).join('');
        container.innerHTML = cardsHTML;
    }

    displayError(message) {
        const container = document.getElementById(this.containerId);
        if (container) {
            container.innerHTML = `<div class="error-message">${message}</div>`;
        } else {
            console.error(message);
        }
    }

    async initialize() {
        await this.loadData();
        this.displayCards();
    }
}

const cardManager = new DevCardManager('devData.json', 'dev-cards-container');
cardManager.initialize();
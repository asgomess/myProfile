function render(result) {
    const container = document.querySelector('#container');
    container.innerHTML = '';
    
    const list = document.createElement('div');
    // Centering the list container
    list.style = `display: flex; justify-content: center; width: 100%; margin-top: 5%`;
    list.className = `text-center`;

    const item = document.createElement('div');
    item.className = 'api-card-container';

    // We use the same classes as your profile card for total consistency
    item.innerHTML = `
        <div class="profile-presentation-card covid-card">
            <div class="card-horizontal-layout">
                
                <div class="profile-text-content">
                    <div class="card-header">
                        <div class="pulse-dot"></div>
                        <span class="header-text">SARS-CoV-II</span>
                        <hr>
                    </div>
                    
                    <div class="main-metric">
                        <p class="profile-tagline">Global Cases</p>
                        <h2 class="profile-name">${result.cases.toLocaleString()}</h2>
                    </div>

                    <div class="stats-grid">
                        <div class="stat-box">
                            <label>Today</label>
                            <span class="val-highlight">+${result.todayCases.toLocaleString()}</span>
                        </div>
                        <div class="stat-box">
                            <label>Countries</label>
                            <span class="val-highlight">${result.affectedCountries}</span>
                        </div>
                    </div>

                    <div class="card-footer">
                        <span class="text-footer">Last sync:  Today at ${new Date(result.updated).toLocaleTimeString()}</span>
                    </div>
                </div>

                <div class="profile-avatar">
                    <div class="containerPhoto data-visual">
                        <span class="globe-icon">🌍</span>
                    </div>     
                </div>

            </div>
        </div>
    `;

    list.appendChild(item);
    container.appendChild(list);
}

export default { render };  
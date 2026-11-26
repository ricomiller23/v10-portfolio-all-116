document.addEventListener('DOMContentLoaded', () => {
    const tickerList = document.getElementById('ticker-list');
    const globalSearch = document.getElementById('global-search');
    const visibleCount = document.getElementById('visible-count');
    const modal = document.getElementById('entity-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.querySelector('.close-modal');
    
    // Bates Lookup Elements
    const batesInput = document.getElementById('bates-input');
    const batesSearchBtn = document.getElementById('bates-search-btn');
    const batesResult = document.getElementById('bates-result');

    const allEntities = [
        ...INTERPRETER_DATA.tickers.map(e => ({ ...e, type: 'Ticker' })),
        ...INTERPRETER_DATA.accounts.map(e => ({ ...e, type: 'Account' })),
        ...INTERPRETER_DATA.categories.map(e => ({ ...e, type: 'Legal/Admin' }))
    ];

    function renderEntities(filtered) {
        tickerList.innerHTML = '';
        filtered.forEach(entity => {
            const row = document.createElement('div');
            row.className = 'ticker-row';
            row.innerHTML = `
                <span class="symbol">${entity.name}</span>
                <span class="count">${entity.count} Docs</span>
            `;
            row.onclick = () => showEntityDetails(entity);
            tickerList.appendChild(row);
        });
        visibleCount.innerText = filtered.length;
    }

    function showEntityDetails(entity) {
        modalBody.innerHTML = `
            <div class="modal-header">
                <h2>${entity.type}: ${entity.name}</h2>
                <p class="tagline">Location: ${entity.path}</p>
            </div>
            <div class="modal-stats">
                <p><strong>Total Document Count:</strong> ${entity.count}</p>
            </div>
            <h3>Sample Files (Initial Survey)</h3>
            <ul class="sample-files">
                ${entity.samples.length > 0 
                    ? entity.samples.map(f => `<li><span class="icon">📄</span> ${f}</li>`).join('')
                    : '<li>No samples available in current index.</li>'}
            </ul>
        `;
        modal.style.display = 'block';
    }

    // Search Logic
    globalSearch.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = allEntities.filter(entity => 
            entity.name.toLowerCase().includes(term) || 
            entity.path.toLowerCase().includes(term)
        );
        renderEntities(filtered);
    });

    // Close Modal
    closeModal.onclick = () => modal.style.display = 'none';
    window.onclick = (event) => {
        if (event.target == modal) modal.style.display = 'none';
    };

    // Bates Lookup Logic
    batesSearchBtn.onclick = () => {
        const val = batesInput.value.trim().toUpperCase();
        if (!val.startsWith('EFTA')) {
            batesResult.innerText = 'Error: Invalid Bates prefix. Use EFTA.';
            return;
        }
        
        const numPart = parseInt(val.replace('EFTA', ''));
        if (isNaN(numPart)) {
            batesResult.innerText = 'Error: Invalid Bates number format.';
            return;
        }

        if (numPart >= 9016 && numPart <= 9675) {
            batesResult.innerHTML = `<strong>Finding:</strong> ${val} is in <strong>VOL00007</strong> (DOCS 01-17).`;
        } else if (numPart >= 9676 && numPart <= 39024) {
            batesResult.innerHTML = `<strong>Finding:</strong> ${val} is in <strong>VOL00008</strong> (DOCS 18-10612).`;
        } else {
            batesResult.innerText = 'Finding: Bates number outside of production range.';
        }
    };

    // Initial Render
    renderEntities(allEntities);
});

// Exposed globally for onclicks in HTML
window.filterEntities = (type) => {
    const list = document.getElementById('ticker-list');
    const globalSearch = document.getElementById('global-search');
    
    if (type === 'all') {
        globalSearch.value = '';
        globalSearch.dispatchEvent(new Event('input'));
    } else if (type === 'EFTA') {
        globalSearch.value = 'EFTA';
        globalSearch.dispatchEvent(new Event('input'));
    }
};

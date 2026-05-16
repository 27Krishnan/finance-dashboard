const API_URL = 'http://localhost:8000';

const statusText = document.getElementById('status-text');
const statusMsg = document.getElementById('status-msg');
const syncBtn = document.getElementById('sync-btn');
const tradesBody = document.getElementById('trades-body');
const totalTradesSpan = document.getElementById('total-trades');
const activeHoldingsSpan = document.getElementById('active-holdings');
const modal = document.getElementById('password-modal');
const modalFilename = document.getElementById('modal-filename');

let chart = null;

async function updateStatus() {
    try {
        const response = await fetch(`${API_URL}/status`);
        const data = await response.json();
        
        statusText.innerText = data.status.toUpperCase();
        statusMsg.innerText = data.message;
        
        if (data.status === 'running') {
            syncBtn.disabled = true;
            syncBtn.innerHTML = '<span class="icon">⏳</span> Syncing...';
        } else if (data.status === 'waiting_for_password') {
            syncBtn.disabled = false;
            syncBtn.innerHTML = '<span class="icon">🔄</span> Sync Mailbox';
            showPasswordModal(data.message.split('for ')[1]);
        } else {
            syncBtn.disabled = false;
            syncBtn.innerHTML = '<span class="icon">🔄</span> Sync Mailbox';
        }
    } catch (error) {
        console.error('Error fetching status:', error);
    }
}

async function fetchData() {
    try {
        const response = await fetch(`${API_URL}/data`);
        const data = await response.json();
        
        renderTransactions(data.trades);
        renderHoldings(data.portfolio);
        renderMF(data.mutual_funds);
        renderStats(data);
        updateChart(data.portfolio);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

function renderTransactions(trades) {
    const body = document.getElementById('trades-body');
    body.innerHTML = '';
    trades.forEach(trade => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${new Date(trade.date).toLocaleDateString()}</td>
            <td>${trade.instrument}</td>
            <td style="color: ${trade.action === 'BUY' ? '#10b981' : '#ef4444'}">${trade.action}</td>
            <td>${trade.quantity}</td>
            <td>${trade.price}</td>
            <td>${trade.amount}</td>
        `;
        body.appendChild(row);
    });
}

function renderHoldings(portfolio) {
    const body = document.getElementById('holdings-body');
    body.innerHTML = '';
    portfolio.forEach(item => {
        const row = document.createElement('tr');
        const value = (item.quantity * item.avg_price).toFixed(2);
        row.innerHTML = `
            <td>${item.instrument}</td>
            <td>${item.quantity}</td>
            <td>${item.avg_price}</td>
            <td>${value}</td>
        `;
        body.appendChild(row);
    });
}

function renderMF(mf) {
    const body = document.getElementById('mf-body');
    body.innerHTML = '';
    mf.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.scheme_name}</td>
            <td>${item.units}</td>
            <td>${item.nav}</td>
            <td>${item.current_value}</td>
        `;
        body.appendChild(row);
    });
}

function renderStats(data) {
    totalTradesSpan.innerText = data.trades.length;
    activeHoldingsSpan.innerText = data.portfolio.length;
}

// Tab Switching Logic
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons and panes
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Show corresponding pane
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(`${tabId}-content`).classList.add('active');
    });
});

function updateChart(portfolio) {
    const ctx = document.getElementById('portfolioChart').getContext('2d');
    
    const labels = portfolio.map(p => p.instrument);
    const values = portfolio.map(p => p.quantity * p.avg_price);
    
    if (chart) chart.destroy();
    
    chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: [
                    '#38bdf8', '#818cf8', '#c084fc', '#fb7185', '#fbbf24', '#34d399'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#94a3b8' }
                }
            }
        }
    });
}

function showPasswordModal(filename) {
    modal.style.display = 'flex';
    modalFilename.innerText = `File: ${filename}`;
}

syncBtn.addEventListener('click', async () => {
    await fetch(`${API_URL}/sync`, { method: 'POST' });
    updateStatus();
});

document.getElementById('submit-hint').addEventListener('click', async () => {
    const hint = document.getElementById('password-hint').value;
    const filename = modalFilename.innerText.split(': ')[1];
    
    await fetch(`${API_URL}/provide-hint`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename, hint })
    });
    
    modal.style.display = 'none';
    updateStatus();
});

document.getElementById('close-modal').addEventListener('click', () => {
    modal.style.display = 'none';
});

// Initial load
updateStatus();
fetchData();
setInterval(updateStatus, 3000);
setInterval(fetchData, 10000);

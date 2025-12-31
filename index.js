    // --- State Management ---
const APP_DATA = {
    expenses: JSON.parse(localStorage.getItem('mist_expenses')) || [],
    currency: localStorage.getItem('mist_currency') || 'INR',
    currencySymbol: '₹',
    symbols: {
        'INR': '₹', 'USD': '$', 'EUR': '€', 'GBP': '£', 'JPY': '¥'
    }
};

// --- DOM Elements ---
const dom = {
    balance: document.getElementById('totalBalance'),
    currencySym: document.getElementById('currencySymbol'),
    currencySelect: document.getElementById('currencySelect'),
    dailyList: document.getElementById('dailyList'),
    monthlyStories: document.getElementById('monthlyStories'),
    addModal: document.getElementById('addModal'),
    openAddBtn: document.getElementById('openAddModalBtn'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    expenseForm: document.getElementById('expenseForm'),
    navItems: document.querySelectorAll('.nav-item'),
    tabs: document.querySelectorAll('.tab-content'),
    chips: document.querySelectorAll('.chip'),
    moods: document.querySelectorAll('.mood-btn'),
    insightText: document.getElementById('insightText'),
    cursor: document.getElementById('cursor'),
    animationLayer: document.getElementById('animationLayer')
};

// --- Initialization ---
function init() {
    updateCurrencyDisplay();
    renderExpenses();
    setupEventListeners();
    setupCursor();
}

// --- Custom Cursor Logic ---
function setupCursor() {
    document.addEventListener('mousemove', (e) => {
        dom.cursor.style.left = e.clientX + 'px';
        dom.cursor.style.top = e.clientY + 'px';
    });

    // Add hover effect for clickable elements
    const clickables = document.querySelectorAll('button, input, select, .chip, .mood-btn');
    clickables.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('hover-active'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('hover-active'));
    });
}

// --- Event Listeners ---
function setupEventListeners() {
    // Currency Change
    dom.currencySelect.value = APP_DATA.currency;
    dom.currencySelect.addEventListener('change', (e) => {
        APP_DATA.currency = e.target.value;
        APP_DATA.currencySymbol = APP_DATA.symbols[APP_DATA.currency];
        localStorage.setItem('mist_currency', APP_DATA.currency);
        updateCurrencyDisplay();
        renderExpenses(); // Re-render to update symbols
    });

    // Modal Handling
    dom.openAddBtn.addEventListener('click', () => {
        dom.addModal.classList.add('open');
        // Reset form selections
        resetFormSelection();
    });
    dom.closeModalBtn.addEventListener('click', () => dom.addModal.classList.remove('open'));

    // Category Selection
    dom.chips.forEach(chip => {
        chip.addEventListener('click', () => {
            dom.chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
        });
    });

    // Mood Selection
    dom.moods.forEach(mood => {
        mood.addEventListener('click', () => {
            dom.moods.forEach(m => m.classList.remove('active'));
            mood.classList.add('active');
        });
    });

    // Form Submission
    dom.expenseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addExpense();
    });

    // Tab Navigation
    dom.navItems.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            
            // Remove active classes
            dom.navItems.forEach(b => b.classList.remove('active'));
            dom.tabs.forEach(t => t.classList.remove('active'));

            // Add active classes
            btn.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });
}

function updateCurrencyDisplay() {
    APP_DATA.currencySymbol = APP_DATA.symbols[APP_DATA.currency];
    dom.currencySym.innerText = APP_DATA.currencySymbol;
    document.querySelector('.currency-prefix').innerText = APP_DATA.currencySymbol;
}

function resetFormSelection() {
    dom.chips.forEach(c => c.classList.remove('active'));
    dom.chips[0].classList.add('active'); // Default to Food
    dom.moods.forEach(m => m.classList.remove('active'));
    dom.moods[1].classList.add('active'); // Default to Chill
    document.getElementById('amountInput').value = '';
    document.getElementById('descInput').value = '';
}

// --- Core Logic ---

function addExpense() {
    const amount = parseFloat(document.getElementById('amountInput').value);
    const desc = document.getElementById('descInput').value;
    const category = document.querySelector('.chip.active').getAttribute('data-cat');
    const mood = document.querySelector('.mood-btn.active').getAttribute('data-mood');

    if (!amount || !desc) return;

    const newExpense = {
        id: Date.now(),
        amount,
        desc,
        category,
        mood,
        date: new Date().toLocaleDateString(),
        timestamp: Date.now()
    };

    APP_DATA.expenses.unshift(newExpense); // Add to top
    saveData();
    renderExpenses();
    dom.addModal.classList.remove('open');

    // Trigger Animation based on amount
    if (amount > 1000) {
        triggerMoneyRain();
        playSound('cha-ching');
    } else {
        triggerPulse();
        playSound('pop');
    }
}

function renderExpenses() {
    dom.dailyList.innerHTML = '';
    let total = 0;

    if (APP_DATA.expenses.length === 0) {
        dom.dailyList.innerHTML = `
            <div class="empty-state" style="text-align:center; padding: 40px; opacity: 0.6;">
                <i class="fa-solid fa-wind" style="font-size: 2rem; margin-bottom: 10px;"></i>
                <p>No expenses yet. The mist is clear.</p>
            </div>
        `;
    }

    APP_DATA.expenses.forEach(exp => {
        total += exp.amount;
        const el = document.createElement('div');
        el.className = 'expense-item';
        el.innerHTML = `
            <div class="expense-left">
                <div class="cat-icon">${getCategoryIcon(exp.category)}</div>
                <div class="expense-info">
                    <h4>${exp.desc}</h4>
                    <span>${exp.category} • ${exp.mood}</span>
                </div>
            </div>
            <div class="expense-amount">
                - ${APP_DATA.currencySymbol}${exp.amount.toFixed(2)}
            </div>
        `;
        dom.dailyList.appendChild(el);
    });

    dom.balance.innerText = total.toLocaleString();
    updateInsight(total);
    renderStories(total);
}

function getCategoryIcon(cat) {
    const map = {
        'Food': '🍔', 'Travel': '🚕', 'Rent': '🏠',
        'Shopping': '🛍️', 'Entertainment': '🎧', 'Education': '📚'
    };
    return map[cat] || '💸';
}

function updateInsight(total) {
    if (total === 0) {
        dom.insightText.innerText = "Wallet is full, soul is happy. 😌";
    } else if (total < 500) {
        dom.insightText.innerText = "Just a little spending today. Nice.";
    } else if (total < 2000) {
        dom.insightText.innerText = "Money flows like water...";
    } else {
        dom.insightText.innerText = "Whoa! Big spender alert! 🚨";
    }
}

// --- Storytelling Tab Logic (No Charts) ---
function renderStories(total) {
    if (APP_DATA.expenses.length === 0) return;

    // Find top category
    const catCounts = {};
    APP_DATA.expenses.forEach(e => {
        catCounts[e.category] = (catCounts[e.category] || 0) + e.amount;
    });
    
    const topCat = Object.keys(catCounts).reduce((a, b) => catCounts[a] > catCounts[b] ? a : b);

    dom.monthlyStories.innerHTML = `
        <div class="glass-card" style="margin-bottom: 15px; border-left: 4px solid var(--accent);">
            <h3>The Vibe Check</h3>
            <p style="margin-top:5px; color:#cbd5e1; line-height: 1.5;">
                You've spent a total of <strong>${APP_DATA.currencySymbol}${total}</strong> recently. 
                Your wallet seems to have a weakness for <strong>${topCat}</strong>.
            </p>
        </div>
        <div class="glass-card" style="border-left: 4px solid var(--primary);">
            <h3>Mood Swing</h3>
            <p style="margin-top:5px; color:#cbd5e1;">
                Most of your spending happens when you are feeling 
                <strong>${getDominantMood()}</strong>.
            </p>
        </div>
    `;
}

function getDominantMood() {
    const counts = {};
    APP_DATA.expenses.forEach(e => { counts[e.mood] = (counts[e.mood] || 0) + 1; });
    return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
}

function saveData() {
    localStorage.setItem('mist_expenses', JSON.stringify(APP_DATA.expenses));
}

// --- Animations ---

function triggerMoneyRain() {
    for (let i = 0; i < 30; i++) {
        const coin = document.createElement('div');
        coin.innerText = ['💸','💰','💎'][Math.floor(Math.random()*3)];
        coin.className = 'money-rain';
        coin.style.left = Math.random() * 100 + 'vw';
        coin.style.animationDuration = (Math.random() * 2 + 2) + 's';
        dom.animationLayer.appendChild(coin);
        
        setTimeout(() => coin.remove(), 4000);
    }
}

function triggerPulse() {
    const card = document.querySelector('.modal-card');
    card.style.transform = "scale(0.98)";
    setTimeout(() => card.style.transform = "scale(1)", 100);
}

// Simple sound simulator
function playSound(type) {
    // In a real app, use Audio() objects here.
    // For now, we trust the visual feedback.
    console.log(`Playing sound: ${type}`);
}

// Run
init();
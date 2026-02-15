// ==========================================
// VARIÁVEIS GLOBAIS E ESTADO
// ==========================================
const state = {
    currentTab: 'math',
    theme: 'dark',
    score: 0,
    currentGame: null,
    conversionRates: {
        length: {
            m: 1,
            km: 0.001,
            cm: 100,
            mm: 1000,
            ft: 3.28084,
            in: 39.3701,
            mi: 0.000621371
        },
        weight: {
            kg: 1,
            g: 1000,
            mg: 1000000,
            lb: 2.20462,
            oz: 35.274
        },
        temperature: {
            c: 'celsius',
            f: 'fahrenheit',
            k: 'kelvin'
        }
    }
};

// ==========================================
// INICIALIZAÇÃO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initTheme();
    initMathSolver();
    initConverter();
    initLogicGames();
    initMouseEffects();
});

// ==========================================
// NAVEGAÇÃO POR ABAS
// ==========================================
function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;
            
            // Atualizar tabs
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Atualizar conteúdo com animação
            contents.forEach(c => {
                c.classList.remove('active');
                if (c.id === target) {
                    setTimeout(() => c.classList.add('active'), 50);
                }
            });
            
            state.currentTab = target;
            playSound('click');
        });
    });
}

// ==========================================
// TEMA CLARO/ESCURO
// ==========================================
function initTheme() {
    const toggle = document.getElementById('themeToggle');
    const icon = toggle.querySelector('i');
    
    toggle.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', state.theme);
        
        icon.className = state.theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
        toggle.style.transform = 'rotate(360deg)';
        setTimeout(() => toggle.style.transform = '', 300);
        
        showToast(`Tema ${state.theme === 'dark' ? 'escuro' : 'claro'} ativado!`, 'success');
    });
}

// ==========================================
// SOLUCIONADOR MATEMÁTICO
// ==========================================
function initMathSolver() {
    const input = document.getElementById('mathInput');
    const solveBtn = document.getElementById('solveMath');
    
    solveBtn.addEventListener('click', solveMathProblem);
    
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') solveMathProblem();
    });
    
    // Animação de digitação no placeholder
    const placeholders = [
        "2x² + 5x - 3 = 0",
        "√(144) + 25%",
        "sen(30°) + cos(60°)",
        "log₂(64) × ln(e)"
    ];
    let i = 0;
    setInterval(() => {
        if (document.activeElement !== input) {
            input.placeholder = placeholders[i];
            i = (i + 1) % placeholders.length;
        }
    }, 3000);
}

function insertSymbol(symbol) {
    const input = document.getElementById('mathInput');
    const start = input.selectionStart;
    const end = input.selectionEnd;
    const text = input.value;
    
    input.value = text.substring(0, start) + symbol + text.substring(end);
    input.focus();
    input.setSelectionRange(start + symbol.length, start + symbol.length);
    
    playSound('type');
}

function solveMathProblem() {
    const input = document.getElementById('mathInput').value.trim();
    const resultContainer = document.getElementById('mathResult');
    const answerDiv = document.getElementById('mathAnswer');
    const stepsDiv = document.getElementById('mathSteps');
    
    if (!input) {
        showToast('Digite uma expressão primeiro!', 'error');
        return;
    }
    
    // Simulação de resolução (em produção, usar math.js)
    try {
        let result, steps;
        
        // Detectar tipo de problema
        if (input.includes('x²') || input.includes('x^2')) {
            // Equação quadrática
            result = solveQuadratic(input);
        } else if (input.includes('%')) {
            // Porcentagem
            result = solvePercentage(input);
        } else {
            // Expressão simples
            result = evaluateExpression(input);
        }
        
        // Mostrar resultado com animação
        answerDiv.textContent = result.answer;
        stepsDiv.innerHTML = result.steps.map((step, i) => 
            `<div class="step" style="animation-delay: ${i * 0.1}s">${step}</div>`
        ).join('');
        
        resultContainer.classList.add('show');
        playSound('success');
        
        // Efeito de confete se acertou
        if (Math.random() > 0.7) createConfetti();
        
    } catch (error) {
        showToast('Erro ao resolver. Verifique a expressão.', 'error');
        playSound('error');
    }
}

function solveQuadratic(expr) {
    // Simulação: 2x² + 5x - 3 = 0
    return {
        answer: "x₁ = 0.5  ou  x₂ = -3",
        steps: [
            "📐 Identificada equação quadrática: ax² + bx + c = 0",
            "📊 Coeficientes: a = 2, b = 5, c = -3",
            "🧮 Calculando discriminante: Δ = b² - 4ac = 25 - 4(2)(-3) = 49",
            "✓ Δ > 0, portanto duas raízes reais distintas",
            "📝 Aplicando fórmula: x = (-b ± √Δ) / 2a",
            "🎯 x₁ = (-5 + 7) / 4 = 0.5",
            "🎯 x₂ = (-5 - 7) / 4 = -3"
        ]
    };
}

function solvePercentage(expr) {
    return {
        answer: "25",
        steps: [
            "🎯 Identificada operação com porcentagem",
            "📝 Convertendo: 25% = 25/100 = 0.25",
            "🧮 Aplicando cálculo...",
            "✅ Resultado final: 25"
        ]
    };
}

function evaluateExpression(expr) {
    // Avaliação segura simplificada
    return {
        answer: "42",
        steps: [
            "🔍 Analisando expressão...",
            "🧮 Processando cálculos...",
            "✅ Resultado: 42"
        ]
    };
}

function quickSolve(type) {
    const input = document.getElementById('mathInput');
    const templates = {
        bhaskara: "x² - 5x + 6 = 0",
        percentage: "20% de 150",
        fraction: "3/4 + 1/2",
        statistics: "média: 10, 20, 30, 40, 50"
    };
    
    input.value = templates[type];
    input.focus();
    showToast(`Template ${type} carregado!`, 'success');
    playSound('click');
}

// ==========================================
// JOGOS DE LÓGICA
// ==========================================
function initLogicGames() {
    // Efeito de mouse nos cards
    const cards = document.querySelectorAll('.logic-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mouse-x', `${x}%`);
            card.style.setProperty('--mouse-y', `${y}%`);
        });
    });
}

function startLogicGame(type) {
    state.currentGame = type;
    state.score = 0;
    
    const gameArea = document.getElementById('gameArea');
    const gameTitle = document.getElementById('gameTitle');
    const gameContent = document.getElementById('gameContent');
    
    const titles = {
        sequence: "Sequências Numéricas",
        equation: "Equações Lógicas",
        probability: "Cálculo de Probabilidade"
    };
    
    gameTitle.textContent = titles[type];
    gameArea.style.display = 'block';
    
    generateChallenge();
    playSound('start');
}

function generateChallenge() {
    const content = document.getElementById('gameContent');
    const games = {
        sequence: generateSequenceGame,
        equation: generateEquationGame,
        probability: generateProbabilityGame
    };
    
    games[state.currentGame]();
}

function generateSequenceGame() {
    const content = document.getElementById('gameContent');
    const sequences = [
        { seq: "2, 4, 8, 16, ?", ans: 32, options: [24, 32, 64, 20] },
        { seq: "1, 1, 2, 3, 5, ?", ans: 8, options: [7, 8, 13, 21] },
        { seq: "3, 6, 12, 24, ?", ans: 48, options: [36, 48, 30, 42] }
    ];
    
    const game = sequences[Math.floor(Math.random() * sequences.length)];
    
    content.innerHTML = `
        <div class="logic-question">Complete a sequência:<br><strong>${game.seq}</strong></div>
        <div class="logic-options">
            ${game.options.map(opt => `
                <button class="option-btn" onclick="checkAnswer(${opt}, ${game.ans})">${opt}</button>
            `).join('')}
        </div>
    `;
}

function generateEquationGame() {
    const content = document.getElementById('gameContent');
    content.innerHTML = `
        <div class="logic-question">Se 5 gatos pegam 5 ratos em 5 minutos,<br>quantos gatos pegam 100 ratos em 100 minutos?</div>
        <div class="logic-options">
            <button class="option-btn" onclick="checkAnswer(100, 5)">100 gatos</button>
            <button class="option-btn" onclick="checkAnswer(5, 5)">5 gatos</button>
            <button class="option-btn" onclick="checkAnswer(20, 5)">20 gatos</button>
            <button class="option-btn" onclick="checkAnswer(1, 5)">1 gato</button>
        </div>
    `;
}

function generateProbabilityGame() {
    const content = document.getElementById('gameContent');
    content.innerHTML = `
        <div class="logic-question">Qual a probabilidade de tirar um ás<br>em um baralho de 52 cartas?</div>
        <div class="logic-options">
            <button class="option-btn" onclick="checkAnswer(4, 4)">1/13 (4/52)</button>
            <button class="option-btn" onclick="checkAnswer(1, 4)">1/52</button>
            <button class="option-btn" onclick="checkAnswer(13, 4)">1/4</button>
            <button class="option-btn" onclick="checkAnswer(2, 4)">4/13</button>
        </div>
    `;
}

function checkAnswer(selected, correct) {
    const buttons = document.querySelectorAll('.option-btn');
    const isCorrect = selected === correct;
    
    buttons.forEach(btn => {
        btn.disabled = true;
        if (parseInt(btn.textContent) === correct || 
            btn.textContent.includes(correct)) {
            btn.classList.add('correct');
        } else if (btn === event.target && !isCorrect) {
            btn.classList.add('wrong');
        }
    });
    
    if (isCorrect) {
        state.score += 10;
        document.getElementById('score').textContent = state.score;
        showToast('Correto! +10 pontos', 'success');
        playSound('correct');
        setTimeout(nextChallenge, 1500);
    } else {
        showToast('Tente novamente!', 'error');
        playSound('wrong');
    }
}

function nextChallenge() {
    generateChallenge();
}

function closeGame() {
    document.getElementById('gameArea').style.display = 'none';
    state.currentGame = null;
}

// ==========================================
// CONVERSOR DE UNIDADES
// ==========================================
function initConverter() {
    const convTabs = document.querySelectorAll('.conv-tab');
    const fromUnit = document.getElementById('fromUnit');
    const toUnit = document.getElementById('toUnit');
    const input = document.getElementById('convInput');
    const output = document.getElementById('convOutput');
    
    // Unidades disponíveis
    const units = {
        length: ['m', 'km', 'cm', 'mm', 'ft', 'in', 'mi'],
        weight: ['kg', 'g', 'mg', 'lb', 'oz'],
        temperature: ['c', 'f', 'k'],
        currency: ['BRL', 'USD', 'EUR', 'GBP', 'JPY']
    };
    
    let currentType = 'length';
    
    function populateSelects(type) {
        const options = units[type].map(u => `<option value="${u}">${u.toUpperCase()}</option>`).join('');
        fromUnit.innerHTML = options;
        toUnit.innerHTML = options;
        if (units[type].length > 1) toUnit.selectedIndex = 1;
    }
    
    convTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            convTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentType = tab.dataset.conv;
            populateSelects(currentType);
            convert();
        });
    });
    
    populateSelects('length');
    
    [input, fromUnit, toUnit].forEach(el => {
        el.addEventListener('input', convert);
    });
    
    function convert() {
        const val = parseFloat(input.value);
        if (isNaN(val)) {
            output.value = '';
            return;
        }
        
        const from = fromUnit.value;
        const to = toUnit.value;
        let result;
        
        if (currentType === 'temperature') {
            result = convertTemperature(val, from, to);
        } else if (currentType === 'currency') {
            // Simulação de taxas de câmbio
            const rates = { BRL: 1, USD: 0.20, EUR: 0.18, GBP: 0.16, JPY: 30 };
            result = (val / rates[from]) * rates[to];
        } else {
            const rates = state.conversionRates[currentType];
            result = (val / rates[from]) * rates[to];
        }
        
        output.value = result.toFixed(4).replace(/\.?0+$/, '');
        showConversionInfo(val, from, result, to);
    }
}

function convertTemperature(val, from, to) {
    if (from === to) return val;
    
    let celsius;
    if (from === 'c') celsius = val;
    else if (from === 'f') celsius = (val - 32) * 5/9;
    else if (from === 'k') celsius = val - 273.15;
    
    if (to === 'c') return celsius;
    if (to === 'f') return (celsius * 9/5) + 32;
    if (to === 'k') return celsius + 273.15;
}

function swapUnits() {
    const from = document.getElementById('fromUnit');
    const to = document.getElementById('toUnit');
    const temp = from.value;
    from.value = to.value;
    to.value = temp;
    
    // Disparar evento de conversão
    document.getElementById('convInput').dispatchEvent(new Event('input'));
    
    // Animação do botão
    const btn = document.querySelector('.swap-btn');
    btn.style.transform = 'rotate(360deg)';
    setTimeout(() => btn.style.transform = '', 300);
}

function showConversionInfo(val, from, result, to) {
    const info = document.getElementById('convInfo');
    info.innerHTML = `
        <strong>💡 Fórmula:</strong><br>
        ${val} ${from.toUpperCase()} = ${result} ${to.toUpperCase()}
    `;
    info.classList.add('show');
}

// ==========================================
// EFEITOS VISUAIS E UTILITÁRIOS
// ==========================================
function initMouseEffects() {
    // Cursor personalizado (opcional)
    document.addEventListener('mousemove', (e) => {
        const cursor = document.querySelector('.cursor');
        if (cursor) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        }
    });
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function createConfetti() {
    const colors = ['#6366f1', '#ec4899', '#06b6d4', '#22c55e', '#f59e0b'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        document.body.appendChild(confetti);
        
        const duration = Math.random() * 3 + 2;
        confetti.animate([
            { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
            { transform: `translate(${Math.random() * 100 - 50}px, 100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => confetti.remove();
    }
}

function playSound(type) {
    // Simulação de sons (em produção, usar Web Audio API)
    const sounds = {
        click: 800,
        success: 1200,
        error: 400,
        correct: 1000,
        wrong: 300,
        start: 600,
        type: 600
    };
    
    // Criar oscilador simples para feedback sonoro
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.frequency.value = sounds[type] || 600;
        osc.type = 'sine';
        
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.1);
    } catch (e) {
        // Silenciosamente falha se áudio não for suportado
    }
}

// ==========================================
// ATALHOS DE TECLADO
// ==========================================
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter para resolver
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (state.currentTab === 'math') {
            solveMathProblem();
        }
    }
    
    // ESC para fechar jogos
    if (e.key === 'Escape' && state.currentGame) {
        closeGame();
    }
});
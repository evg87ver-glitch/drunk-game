const ranks = ['7', '8', '9', '10', 'Валет', 'Дама', 'Король', 'Туз'];
const suits = [
    { symbol: '♠', name: 'piki', color: 'black' },
    { symbol: '♣', name: 'kresti', color: 'black' },
    { symbol: '♥', name: 'chervi', color: 'red' },
    { symbol: '♦', name: 'bubni', color: 'red' }
];

const power = { '7': 7, '8': 8, '9': 9, '10': 10, 'Валет': 11, 'Дама': 12, 'Король': 13, 'Туз': 14 };

let deck1 = [];
let deck2 = [];
let pot = [];

function createDecks() {
    let fullDeck = [];
    for (let r of ranks) {
        for (let s of suits) {
            fullDeck.push({ rank: r, suit: s });
        }
    }
    fullDeck.sort(() => Math.random() - 0.5);
    deck1 = fullDeck.slice(0, 16);
    deck2 = fullDeck.slice(16, 32);
}

const startBtn = document.getElementById('start-btn');
const gameScreen = document.getElementById('game-screen');
const startScreen = document.getElementById('start-screen');

startBtn.onclick = (e) => {
    e.stopPropagation();
    createDecks();
    startScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    updateUI("Игра началась!");
};

window.onclick = () => {
    if (gameScreen.classList.contains('hidden')) return;
    if (deck1.length === 0 || deck2.length === 0) return;

    let card1 = deck1.shift();
    let card2 = deck2.shift();

    renderCard('slot1', card1);
    renderCard('slot2', card2);

    pot.push(card1, card2);

    if (power[card1.rank] > power[card2.rank]) {
        deck1.push(...pot);
        pot = [];
        updateUI("Игрок 1 забрал!");
    } else if (power[card2.rank] > power[card1.rank]) {
        deck2.push(...pot);
        pot = [];
        updateUI("Игрок 2 забрал!");
    } else {
        updateUI("НИЧЬЯ! Жми еще раз!");
    }

    checkWinner();
};

function renderCard(slotId, card) {
    const slot = document.getElementById(slotId);
    slot.innerHTML = `
        <div style="color: ${card.suit.color}; display: flex; flex-direction: column; align-items: center;">
            <div style="font-size: 1.2rem;">${card.rank}</div>
            <div style="font-size: 3rem; line-height: 1;">${card.suit.symbol}</div>
        </div>
    `;
}

function updateUI(msg) {
    document.getElementById('count1').innerText = deck1.length;
    document.getElementById('count2').innerText = deck2.length;
    document.getElementById('message').innerText = msg;
    document.getElementById('deck1').innerText = deck1.length;
    document.getElementById('deck2').innerText = deck2.length;
}

function checkWinner() {
    if (deck1.length === 0) alert("Игрок 2 победил!");
    else if (deck2.length === 0) alert("Игрок 1 победил!");
}
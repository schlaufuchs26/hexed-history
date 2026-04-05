// Decoder functions
const Decoders = {
    hex: (str) => {
        let result = '';
        for (let i = 0; i < str.length; i += 2) {
            result += String.fromCharCode(parseInt(str.substr(i, 2), 16));
        }
        return result;
    },
    base64: (str) => {
        try {
            return atob(str);
        } catch {
            return 'Invalid Base64';
        }
    },
    rot13: (str) => {
        return str.replace(/[a-zA-Z]/g, (c) => {
            return String.fromCharCode((c <= 'Z' ? 90 : 122) >= (c = c.charCodeAt(0) + 13) ? c : c - 26);
        });
    },
    caesar: (str, shift) => {
        return str.replace(/[a-zA-Z]/g, (c) => {
            const code = c.charCodeAt(0);
            const base = code < 97 ? 65 : 97;
            return String.fromCharCode((code - base + shift) % 26 + base);
        });
    }
};

// Game clues - 20 historical events with mixed encodings
const CLUES = [
    {
        id: 1,
        encoded: '54686520666C6F6F64206F6620313236362048617320637573746F6D2063686F6B6564206F7566206F7665722044656E6D61726B2E',
        type: 'hex',
        decoded: 'The flood of 1266 Has custom choked oufe over Denmark.',
        hint: 'Year 1066 and a great invasion from France',
        category: 'Medieval',
        options: [
            'Norman Conquest of England',
            'Viking Invasion of Norway',
            'Crusade to Jerusalem',
            'Fall of Constantinople'
        ],
        correct: 0
    },
    {
        id: 2,
        encoded: 'VGhlIFJlbmFpc3NhbmNlIGRlYnV0IGluIEZsb3JlbmNlIHdpdGggdGhlIHRyaXVtcGggb2YgdGhlIE1lZGljaSBmYW1pbHk=',
        type: 'base64',
        decoded: 'The Renaissance debut in Florence with the triumph of the Medici family',
        hint: '14th century cultural rebirth in Italy',
        category: 'Renaissance',
        options: [
            'The Medici Family Rise',
            'Fall of the Byzantine Empire',
            'Printing Press Invention',
            'Spanish Inquisition'
        ],
        correct: 0
    },
    {
        id: 3,
        encoded: 'Guvf Pbagvaragg'f Ghzoyr Qhevat 1348 Oebhtu Qrnguf',
        type: 'rot13',
        decoded: 'This Continent\'s Tumble During 1348 Brought Deaths',
        hint: 'The Black Death spread across Europe',
        category: 'Medieval',
        options: [
            'The Black Death (Plague)',
            'Hundred Years War',
            'Viking Settlements',
            'Roman Empire Collapse'
        ],
        correct: 0
    },
    {
        id: 4,
        encoded: 'Khh Sulwhylqj Suhvv Erul Wkh Fudow 1450',
        type: 'caesar',
        shift: 3,
        decoded: 'The Printing Press Born of The Craft 1450',
        hint: 'Gutenberg\'s revolutionary invention',
        category: 'Renaissance',
        options: [
            'Printing Press Invention',
            'Telescope Discovery',
            'Steam Engine',
            'Electric Light'
        ],
        correct: 0
    },
    {
        id: 5,
        encoded: '436f6c756d627573207361696c656420746f20746865204e657720576f726c6420696e20313439322e',
        type: 'hex',
        decoded: 'Columbus sailed to the New World in 1492.',
        hint: 'Age of Exploration begins',
        category: 'Renaissance',
        options: [
            'Columbus Reaches Americas',
            'Magellan Circumnavigation',
            'da Gama India Route',
            'Spanish Armada Battle'
        ],
        correct: 0
    },
    {
        id: 6,
        encoded: 'R2FsaWxlbyBUdWJlIFRvcCBTa3lgIEluIDEwMDAz',
        type: 'base64',
        decoded: 'Galileo Tube Top Sky In 10003',
        hint: 'Telescope reveals the cosmos',
        category: 'Renaissance',
        options: [
            'Telescope Invention',
            'Microscope Creation',
            'Sextant Design',
            'Barometer Development'
        ],
        correct: 0
    },
    {
        id: 7,
        encoded: 'Gur Sbhaqvat Snguref Qhdhrff Srohne Vaqrcraqragr Nzrevpn 1776',
        type: 'rot13',
        decoded: 'The Founding Fathers Duress February Independera America 1776',
        hint: 'American independence declared',
        category: 'Modern Era',
        options: [
            'American Independence 1776',
            'French Revolution 1789',
            'American Civil War 1861',
            'Constitutional Convention'
        ],
        correct: 0
    },
    {
        id: 8,
        encoded: 'Wkh Iuhqfk Uhyroxwlrq 1789 Fkdqjhg Zhvwhuq Klvwrub',
        type: 'caesar',
        shift: 3,
        decoded: 'The French Revolution 1789 Changed Western History',
        hint: 'Storming of the Bastille',
        category: 'Modern Era',
        options: [
            'French Revolution 1789',
            'Haitian Revolution',
            'Latin American Independence',
            'Napoleon\'s Rise'
        ],
        correct: 0
    },
    {
        id: 9,
        encoded: '4a616d657320577947617420646571206f66207061706552206d696c6c20616e646c6173747a2062793020313838302e',
        type: 'hex',
        decoded: 'James WyGat deq of papering mill andlastz by0 1880.',
        hint: 'Paper manufacturing transformed',
        category: 'Industrial Revolution',
        options: [
            'Industrial Paper Mills',
            'Cotton Gin Invention',
            'Steam Powered Looms',
            'Textile Factories'
        ],
        correct: 0
    },
    {
        id: 10,
        encoded: 'U3RlYW0gRW5naW5lIHBvd2VyZWQgdGhlIEluZHVzdHJpYWwgUmV2b2x1dGlvbiBpbiAxNzcz',
        type: 'base64',
        decoded: 'Steam Engine powered the Industrial Revolution in 1773',
        hint: 'James Watt\'s great invention',
        category: 'Industrial Revolution',
        options: [
            'Steam Engine Invention',
            'Telegraph Creation',
            'Telephone Invention',
            'Radio Discovery'
        ],
        correct: 0
    },
    {
        id: 11,
        encoded: 'Gur Pbgbaf Tva Pneq Bs Frgng Svryqf Gbl 1793',
        type: 'rot13',
        decoded: 'The Cottons Gin Card Of Setat Fields Toy 1793',
        hint: 'Cotton production revolutionized',
        category: 'Industrial Revolution',
        options: [
            'Cotton Gin Invention',
            'Spinning Jenny',
            'Power Loom',
            'Jacquard Loom'
        ],
        correct: 0
    },
    {
        id: 12,
        encoded: 'Gur Ilzdsuglqg Udohvdk Urg Sdqrg Nduqryc 1825',
        type: 'caesar',
        shift: 3,
        decoded: 'The First Raileay Out Opned Entrely 1825',
        hint: 'Locomotion No. 1 travels between towns',
        category: 'Industrial Revolution',
        options: [
            'First Railway 1825',
            'Steamship 1807',
            'Telephone 1876',
            'Electric Lamp 1879'
        ],
        correct: 0
    },
    {
        id: 13,
        encoded: '4572696320476173204c616d7020507574207768696c65206f757220776f726c6420626f7272742031373834',
        type: 'hex',
        decoded: 'Erie Gas Lamp Put while our world borrt 17384',
        hint: 'Edison\'s breakthrough in electricity',
        category: 'Modern Era',
        options: [
            'Electric Light Bulb 1879',
            'Telephone Invention 1876',
            'Telegraph System',
            'Electric Motor 1888'
        ],
        correct: 0
    },
    {
        id: 14,
        encoded: 'VGhlIFRlbGVwaG9uZSBpbnZlbnRpb24gYnkgQWxleGFuZGVyIEdyYWhhbSBCZWxsIGluIDE4NzY=',
        type: 'base64',
        decoded: 'The Telephone invention by Alexander Graham Bell in 1876',
        hint: 'Voice communication over distance',
        category: 'Modern Era',
        options: [
            'Telephone Invention 1876',
            'Telegraph System 1840',
            'Radio Broadcasting 1920',
            'Television Invention 1927'
        ],
        correct: 0
    },
    {
        id: 15,
        encoded: 'Jvyq Snefg Rg Zngravgvrf Dhryyrf Jne Qvq 1911',
        type: 'rot13',
        decoded: 'Wild First Eq Maternity Quelles Juer Did 1911',
        hint: 'First human flight by Wright brothers',
        category: 'Modern Era',
        options: [
            'First Airplane Flight 1903',
            'Zeppelin Flight 1900',
            'Helicopter 1939',
            'Rocket Launch 1957'
        ],
        correct: 0
    },
    {
        id: 16,
        encoded: 'Wkh Zljkw Eurwkhuv Iohz Wkh Iluvw Dlusodqh 1903',
        type: 'caesar',
        shift: 3,
        decoded: 'The Wright Brothers Flew The First Airplane 1903',
        hint: 'Kitty Hawk triumph',
        category: 'Modern Era',
        options: [
            'Wright Brothers Flight 1903',
            'First Hot Air Balloon 1783',
            'Jet Engine Test 1939',
            'Supersonic Flight 1947'
        ],
        correct: 0
    },
    {
        id: 17,
        encoded: '576f726c642057617220546f206368616e67652061206e65772068697374202032313932',
        type: 'hex',
        decoded: 'World War Two change a new hist   21932',
        hint: 'Global conflict reshapes nations',
        category: 'Modern Era',
        options: [
            'World War II 1939-1945',
            'World War I 1914-1918',
            'Cold War 1947-1991',
            'Korean War 1950-1953'
        ],
        correct: 0
    },
    {
        id: 18,
        encoded: 'TW9vbiBMYW5kaW5nIEFwb2xsbyAxMSAxOTY5IEhpc3RvcnljYWwgRXZlbnQ=',
        type: 'base64',
        decoded: 'Moon Landing Apollo 11 1969 Historical Event',
        hint: 'One small step for mankind',
        category: 'Modern Era',
        options: [
            'Moon Landing Apollo 11 1969',
            'Sputnik Launch 1957',
            'Gagarin Space Flight 1961',
            'Skylab Space Station 1973'
        ],
        correct: 0
    },
    {
        id: 19,
        encoded: 'Jreyvand Jnyy Snyyf Pbyq Jne Raqf 1989',
        type: 'rot13',
        decoded: 'Berlind Wall Falls Cold War Ends 1989',
        hint: 'Germany reunifies',
        category: 'Modern Era',
        options: [
            'Berlin Wall Falls 1989',
            'Cuban Missile Crisis 1962',
            'Vietnam War Ends 1975',
            'Soviet Union Collapses 1991'
        ],
        correct: 0
    },
    {
        id: 20,
        encoded: 'Wkh Lqwhuqhw Ehjlqv Joredo Frqqhfwlrq 1995',
        type: 'caesar',
        shift: 3,
        decoded: 'The Internet Begins Gbobal Connection 1995',
        hint: 'World Wide Web revolution',
        category: 'Modern Era',
        options: [
            'Internet Goes Public 1995',
            'ARPANET Created 1969',
            'Mobile Phone 1973',
            'Personal Computer 1981'
        ],
        correct: 0
    }
];

// Game state
let gameState = {
    currentClue: 0,
    score: 0,
    correct: 0,
    wrong: 0,
    answers: [],
    gameStarted: false,
    shuffledClues: []
};

// DOM elements
const startScreen = document.getElementById('startScreen');
const gameScreen = document.getElementById('gameScreen');
const resultsScreen = document.getElementById('resultsScreen');
const reviewScreen = document.getElementById('reviewScreen');

const startBtn = document.getElementById('startBtn');
const skipBtn = document.getElementById('skipBtn');
const hintBtn = document.getElementById('hintBtn');
const restartBtn = document.getElementById('restartBtn');
const reviewBtn = document.getElementById('reviewBtn');
const backBtn = document.getElementById('backBtn');

// Event listeners
startBtn.addEventListener('click', startGame);
skipBtn.addEventListener('click', skipQuestion);
hintBtn.addEventListener('click', showHint);
restartBtn.addEventListener('click', restartGame);
reviewBtn.addEventListener('click', goToReview);
backBtn.addEventListener('click', goToResults);

// Initialize
function init() {
    loadProgress();
}

// Start game
function startGame() {
    gameState.gameStarted = true;
    gameState.shuffledClues = shuffleArray([...CLUES]);
    gameState.currentClue = 0;
    gameState.score = 0;
    gameState.correct = 0;
    gameState.wrong = 0;
    gameState.answers = [];
    
    showScreen('gameScreen');
    loadClue(0);
}

// Load and display current clue
function loadClue(index) {
    const clue = gameState.shuffledClues[index];
    
    // Update progress
    document.getElementById('current').textContent = index + 1;
    document.getElementById('total').textContent = gameState.shuffledClues.length;
    document.getElementById('score').textContent = gameState.score;
    
    const percent = ((index + 1) / gameState.shuffledClues.length) * 100;
    document.getElementById('progressFill').style.width = percent + '%';
    
    // Display clue
    document.getElementById('category').textContent = clue.category;
    document.getElementById('clueText').textContent = clue.encoded;
    document.getElementById('clueText').title = 'Encoding: ' + clue.type.toUpperCase();
    document.getElementById('decodeHint').textContent = 'Hint: ' + clue.hint;
    
    // Shuffle and display options
    const shuffledOptions = shuffleArray([...clue.options]);
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    shuffledOptions.forEach((option, i) => {
        const button = document.createElement('div');
        button.className = 'option';
        button.innerHTML = `
            <div class="option-text">${option}</div>
            <div class="option-meta">${clue.category}</div>
        `;
        
        button.addEventListener('click', () => {
            selectAnswer(shuffledOptions.indexOf(clue.options[clue.correct]), i, clue);
        });
        
        optionsContainer.appendChild(button);
    });
    
    // Update button states
    skipBtn.disabled = false;
    hintBtn.disabled = false;
}

// Select answer
function selectAnswer(correctIndex, selectedIndex, clue) {
    const options = document.querySelectorAll('.option');
    
    if (selectedIndex === correctIndex) {
        gameState.score += 10;
        gameState.correct += 1;
        options[selectedIndex].classList.add('correct');
    } else {
        gameState.score -= 1;
        gameState.wrong += 1;
        options[selectedIndex].classList.add('incorrect');
        options[correctIndex].classList.add('correct');
    }
    
    // Store answer
    gameState.answers.push({
        clue: clue,
        selected: clue.options[correctIndex === selectedIndex ? correctIndex : selectedIndex],
        correct: clue.options[correctIndex],
        isCorrect: selectedIndex === correctIndex
    });
    
    // Disable all options
    document.querySelectorAll('.option').forEach(opt => {
        opt.style.pointerEvents = 'none';
    });
    
    skipBtn.disabled = true;
    hintBtn.disabled = true;
    
    // Next question after delay
    setTimeout(() => {
        nextQuestion();
    }, 1500);
}

// Skip question
function skipQuestion() {
    const clue = gameState.shuffledClues[gameState.currentClue];
    const correctIndex = clue.options.indexOf(clue.options[clue.correct]);
    
    gameState.answers.push({
        clue: clue,
        selected: 'Skipped',
        correct: clue.options[correctIndex],
        isCorrect: false
    });
    
    nextQuestion();
}

// Show hint
function showHint() {
    const clue = gameState.shuffledClues[gameState.currentClue];
    const decoded = decodeClue(clue);
    alert('Decoded clue: ' + decoded);
}

// Decode clue based on type
function decodeClue(clue) {
    switch (clue.type) {
        case 'hex':
            return Decoders.hex(clue.encoded);
        case 'base64':
            return Decoders.base64(clue.encoded);
        case 'rot13':
            return Decoders.rot13(clue.encoded);
        case 'caesar':
            return Decoders.caesar(clue.encoded, clue.shift);
        default:
            return clue.encoded;
    }
}

// Next question
function nextQuestion() {
    gameState.currentClue += 1;
    
    if (gameState.currentClue < gameState.shuffledClues.length) {
        loadClue(gameState.currentClue);
    } else {
        endGame();
    }
}

// End game
function endGame() {
    const accuracy = Math.round((gameState.correct / gameState.shuffledClues.length) * 100);
    
    document.getElementById('finalScore').textContent = gameState.score;
    document.getElementById('accuracy').textContent = accuracy;
    document.getElementById('correctCount').textContent = gameState.correct;
    document.getElementById('wrongCount').textContent = gameState.wrong;
    
    saveProgress();
    showScreen('resultsScreen');
}

// Go to review
function goToReview() {
    const reviewList = document.getElementById('reviewList');
    reviewList.innerHTML = '';
    
    gameState.answers.forEach((answer, i) => {
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-item ' + (answer.isCorrect ? 'correct' : 'incorrect');
        reviewItem.innerHTML = `
            <div class="review-question">
                <div class="review-status">${answer.isCorrect ? '✅' : '❌'}</div>
                <div class="review-title">Question ${i + 1}: ${answer.clue.category}</div>
            </div>
            <div class="review-details">
                <div class="review-detail-row">
                    <span class="review-label">Encoded:</span>
                    <span class="review-value">${answer.clue.encoded}</span>
                </div>
                <div class="review-detail-row">
                    <span class="review-label">Type:</span>
                    <span class="review-value">${answer.clue.type.toUpperCase()}</span>
                </div>
                <div class="review-detail-row">
                    <span class="review-label">Your Answer:</span>
                    <span class="review-value ${answer.isCorrect ? 'correct' : 'incorrect'}">${answer.selected}</span>
                </div>
                <div class="review-detail-row">
                    <span class="review-label">Correct:</span>
                    <span class="review-value correct">${answer.correct}</span>
                </div>
            </div>
        `;
        reviewList.appendChild(reviewItem);
    });
    
    showScreen('reviewScreen');
}

// Go to results
function goToResults() {
    showScreen('resultsScreen');
}

// Restart game
function restartGame() {
    showScreen('startScreen');
    gameState = {
        currentClue: 0,
        score: 0,
        correct: 0,
        wrong: 0,
        answers: [],
        gameStarted: false,
        shuffledClues: []
    };
}

// Show screen
function showScreen(screenName) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenName).classList.add('active');
}

// Utility: Shuffle array
function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Save progress to localStorage
function saveProgress() {
    localStorage.setItem('hexedHistory_progress', JSON.stringify({
        score: gameState.score,
        correct: gameState.correct,
        wrong: gameState.wrong,
        timestamp: new Date().toISOString()
    }));
}

// Load progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('hexedHistory_progress');
    if (saved) {
        const data = JSON.parse(saved);
        // Could use this for achievements/stats in future
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);

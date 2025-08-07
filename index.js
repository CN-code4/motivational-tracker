const quotes = [
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        text: "Success is not the key to happiness. Happiness is the key to success.",
        author: "Albert Schweitzer"
    },
    {
        text: "The expert in anything was once a beginner.",
        author: "Anonymous"
    },
    {
        text: "Success is the sum of small efforts repeated daily.",
        author: "Robert Collier"
    },
    {
        text: "Don't watch the clock; do what it does. Keep going.",
        author: "Sam Levenson"
    },
    {
        text: "You are capable of amazing things.",
        author: "Anonymous"
    },
    {
        text: "Progress, not perfection.",
        author: "Anonymous"
    },
    {
        text: "Every accomplishment starts with the decision to try.",
        author: "John F. Kennedy"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Small steps lead to big achievements.",
        author: "Anonymous"
    },
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },

    {
        text: "It always seems impossible until it's done.",
        author: "Nelson Mandela"
    },

    {
        text: "Your limitation—it's only your imagination.",
        author: "Anonymous"
    },

    {
        text: "Push yourself, because no one else is going to do it for you.",
        author: "Anonymous"
    },

    {
        text: "Great things never come from comfort zones.",
        author: "Anonymous"
    },
    {
        text: "Dream it. Wish it. Do it.",
        author: "Anonymous"
    },
    {
        text: "Success doesn't just find you. You have to go out and get it.",
        author: "Anonymous"
    },
    {
        text: "The harder you work for something, the greater you'll feel when you achieve it.",
        author: "Anonymous"
    },
    {
        text: "Dream bigger. Do bigger.",
        author: "Anonymous"
    },
    {
        text: "Don't stop when you're tired. Stop when you're done.",
        author: "Anonymous"
    },
    {
        text: "Wake up with determination. Go to bed with satisfaction.",
        author: "Anonymous"
    },
    {
        text: "Do something today that your future self will thank you for.",
        author: "Sean Patrick Flanery"
    },
    {
        text: "Little things make big days.",
        author: "Anonymous"
    },
    {
        text: "It's going to be hard, but hard does not mean impossible.",
        author: "Anonymous"
    },
    {
        text: "Don't wait for opportunity. Create it.",
        author: "Anonymous"
    },
    {
        text: "Sometimes we're tested not to show our weaknesses, but to discover our strengths.",
        author: "Anonymous"
    },
    {
        text: "The key to success is to focus on goals, not obstacles.",
        author: "Anonymous"
    },
    {
        text: "You don't have to be perfect, you just have to be consistent.",
        author: "Anonymous"
    },
    {
        text: "Focus on being productive instead of busy.",
        author: "Tim Ferriss"
    },
    {
        text: "A year from now you may wish you had started today.",
        author: "Karen Lamb"
    },
    {
        text: "The best time to plant a tree was 20 years ago. The second best time is now.",
        author: "Chinese Proverb"
    },
    {
        text: "You are never too old to set another goal or to dream a new dream.",
        author: "C.S. Lewis"
    }
];

const quotesText = document.getElementById('quote-text');
const quotesAuthor = document.getElementById('quote-author');
const nextBtn = document.getElementById('new-quote');
const prevBtn = document.getElementById('previous-quote');
const autoBtn = document.getElementById('auto-quote');
const autoIndicator = document.getElementById('auto-indicator');

let currentQuoteIndex = Math.floor(Math.random() * quotes.length);
let lastQuoteIndex = -1;
let autoMode = false;
let autoInterval = null;

function showQuote(index) {
    quotesText.textContent = quotes[index].text;
    quotesAuthor.textContent = `— ${quotes[index].author}`;
    lastQuoteIndex = index;
}

function newQuote() {
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === lastQuoteIndex);

    currentQuoteIndex = randomIndex;
    showQuote(currentQuoteIndex);
}

function nextQuote() {
    currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
    showQuote(currentQuoteIndex);
}

function previousQuote() {
    currentQuoteIndex = (currentQuoteIndex - 1 + quotes.length) % quotes.length;
    showQuote(currentQuoteIndex);
}

function toggleAutoMode() {
    autoMode = !autoMode;

    if (autoMode) {
        autoBtn.textContent = 'Auto: On';
        autoIndicator.classList.add('active');
        autoIndicator.textContent = 'Quote will change automatically every 7 seconds';
        autoInterval = setInterval(newQuote, 7000);
    } else {
        autoBtn.textContent = 'Auto: Off';
        autoIndicator.textContent = 'Click "Next" for a new quote or enable auto mode.';
        autoIndicator.classList.remove('active');
        clearInterval(autoInterval);
    }
    console.log(`Auto mode is now ${autoMode ? 'enabled' : 'disabled'}.`);
    console.log(`Current quote index: ${currentQuoteIndex}`);
}

nextBtn.addEventListener('click', nextQuote);
prevBtn.addEventListener('click', previousQuote);
autoBtn.addEventListener('click', toggleAutoMode);

showQuote(currentQuoteIndex);
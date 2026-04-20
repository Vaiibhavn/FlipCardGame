var symbols = ["❤️", "😭", "😊", "😂", "🌟", "💮", "🤬", "🎉"];

var cards = [];
var flippedCards = [];
var moves = 0;
var matchedPairs = 0;
var lockBoard = false;

var gridEl = document.getElementById("grid");
var movesEl = document.getElementById("moves");
var pairsEl = document.getElementById("pairs");
var messageEl = document.getElementById("message");

function shuffleArray(array) {
    for (var i = array.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    return array;
}

function createCards() {
    var paired = [];
    for (var i = 0; i < symbols.length; i++) {
        paired.push(symbols[i]);
        paired.push(symbols[i]);
    }
    shuffleArray(paired);
    return paired;
}

function renderGrid() {
    gridEl.innerHTML = "";
    cards = createCards();

    for (var i = 0; i < cards.length; i++) {
        var card = document.createElement("div");
        card.className = "card";
        card.setAttribute("data-index", i);
        card.setAttribute("data-symbol", cards[i]);

        var inner = document.createElement("div");
        inner.className = "card-inner";

        var front = document.createElement("div");
        front.className = "card-front";
        front.textContent = cards[i];

        var back = document.createElement("div");
        back.className = "card-back";
        back.textContent = "?";

        inner.appendChild(front);
        inner.appendChild(back);
        card.appendChild(inner);

        card.addEventListener("click", onCardClick);

        gridEl.appendChild(card);
    }
}

function onCardClick() {
    var card = this;

    if (lockBoard) return;
    if (card.classList.contains("flipped")) return;
    if (card.classList.contains("matched")) return;

    card.classList.add("flipped");
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        movesEl.textContent = moves;
        lockBoard = true;
        checkForMatch();
    }
}

function checkForMatch() {
    var first = flippedCards[0];
    var second = flippedCards[1];

    var symbol1 = first.getAttribute("data-symbol");
    var symbol2 = second.getAttribute("data-symbol");

    if (symbol1 === symbol2) {
        first.classList.add("matched");
        second.classList.add("matched");
        matchedPairs++;
        pairsEl.textContent = matchedPairs;
        flippedCards = [];
        lockBoard = false;

        if (matchedPairs === symbols.length) {
            messageEl.textContent = "🎉 You won in " + moves + " moves!";
        }
    } else {
        setTimeout(function () {
            first.classList.remove("flipped");
            second.classList.remove("flipped");
            flippedCards = [];
            lockBoard = false;
        }, 800);
    }
}

function restartGame() {
    moves = 0;
    matchedPairs = 0;
    flippedCards = [];
    lockBoard = false;
    movesEl.textContent = "0";
    pairsEl.textContent = "0";
    messageEl.textContent = "";
    renderGrid();
}

renderGrid();

declare const confetti: any;

console.log("Game started!");

// DOM
const guessInput = document.getElementById("guessInput") as HTMLInputElement;
const guessButton = document.getElementById("guessButton") as HTMLInputElement;
const result = document.getElementById("result") as HTMLParagraphElement;
const board = document.getElementById("board") as HTMLDivElement;

const NUMBER_LENGTH = 4;
const MAX_ATTEMPTS = 6;
const BOARD_SIZE = NUMBER_LENGTH * MAX_ATTEMPTS;

// Game State
const secretNumber = generateSecretNumber();

const tiles: HTMLDivElement[] = [];
let currentRow = 0;

// Setup
createBoard();
setupInput();
setupEvents();

function generateSecretNumber(): string
{
    return Math.floor(Math.random() * 9000 + 1000).toString();
}

function createBoard(): void
{
    for (let i = 0; i < BOARD_SIZE; i++)
    {
        const tile = document.createElement("div");

        tile.classList.add("tile");

        board.appendChild(tile);

        tiles.push(tile);
    }
}

function setupInput(): void
{
    guessInput.addEventListener("input", () =>
    {
        guessInput.value = guessInput.value
            .replace(/\D/g, "")
            .slice(0, NUMBER_LENGTH);
    });
}

function setupEvents(): void
{
    guessButton.addEventListener("click", checkGuess);

    guessInput.addEventListener("keydown", (event) =>
    {
        if (event.key === "Enter")
            checkGuess();
    });
}


function checkGuess(): void
{
    result.textContent = "";
    const guess = guessInput.value;

    if (!/^\d{4}$/.test(guess))
    {
        result.textContent = "Enter exactly 4 digits.";
        return;
    }

    updateBoard(guess);

    if (guess === secretNumber)
    {
        winGame();
        return;
    }

    currentRow++;

    if (currentRow >= MAX_ATTEMPTS)
    {
        loseGame();
        return;
    }

    guessInput.value = "";
    guessInput.focus();
}

function updateBoard(guess: string): void
{
    let availableDigits = secretNumber.split("");
    let tileStates: string[] = ["", "", "", ""];

    // First pass: mark correct digits (green)
    for (let i = 0; i < NUMBER_LENGTH; i++)
    {
        if (guess[i] === secretNumber[i])
        {
            tileStates[i] = "correct";
            availableDigits[i] = "";
        }
    }

    // Second pass: mark present and absent digits
    for (let i = 0; i < NUMBER_LENGTH; i++)
    {
        if (tileStates[i] === "correct")
            continue;

        const currentDigit = guess[i]!;

        const digitIndex = availableDigits.indexOf(currentDigit);

        if (digitIndex !== -1)
        {
            tileStates[i] = "present";
            availableDigits[digitIndex] = "";
        }
        else
            tileStates[i] = "absent";
    }

    // Third pass: update board visuals
    for (let i = 0; i < NUMBER_LENGTH; i++)
    {
        const tileIndex = currentRow * NUMBER_LENGTH + i;
        const tile = tiles[tileIndex]!;

        tile.textContent = guess[i]!;

        tile.classList.add(tileStates[i]!);
    }
}

function winGame(): void
{
    result.textContent = "You Win!";

    confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 }
    });

    guessInput.style.display = "none";
    guessButton.style.display = "none";
}

function loseGame(): void
{
    result.textContent = `Game Over! Number was ${secretNumber}`;

    guessInput.style.display = "none";
    guessButton.style.display = "none";
}
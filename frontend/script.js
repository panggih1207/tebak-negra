
document.addEventListener('DOMContentLoaded', () => {
    const hintElement = document.getElementById('hint');
    const guessInput = document.getElementById('guess-input');
    const guessButton = document.getElementById('guess-button');
    const resultElement = document.getElementById('result');

    const fetchHint = () => {
        fetch('http://localhost:3000/api/country')
            .then(response => response.json())
            .then(data => {
                hintElement.textContent = data.hint;
            });
    };

    const handleGuess = () => {
        const guess = guessInput.value;
        fetch('http://localhost:3000/api/guess', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ guess })
        })
        .then(response => response.json())
        .then(data => {
            if (data.correct) {
                resultElement.textContent = 'Correct!';
                guessInput.value = '';
                fetchHint();
            } else {
                resultElement.textContent = 'Wrong, try again!';
            }
        });
    };

    guessButton.addEventListener('click', handleGuess);

    // Fetch the first hint when the page loads
    fetchHint();
});

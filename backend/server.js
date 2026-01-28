
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const countries = [
    { name: 'Indonesia', hint: 'It is a Southeast Asian nation made up of thousands of volcanic islands.' },
    { name: 'Brazil', hint: 'This country is the largest in South America.' },
    { name: 'Canada', hint: 'It is the second-largest country in the world by total area.' },
    { name: 'Japan', hint: 'It is an island country in East Asia.' }
];

let currentCountry = countries[Math.floor(Math.random() * countries.length)];

app.get('/api/country', (req, res) => {
    res.json({ hint: currentCountry.hint });
});

app.post('/api/guess', (req, res) => {
    const { guess } = req.body;
    if (guess && guess.toLowerCase() === currentCountry.name.toLowerCase()) {
        res.json({ correct: true });
        // Pick a new country
        currentCountry = countries[Math.floor(Math.random() * countries.length)];
    } else {
        res.json({ correct: false });
    }
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});

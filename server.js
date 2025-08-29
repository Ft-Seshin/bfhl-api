const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to check if a string is a number
function isNumber(str) {
    return !isNaN(str) && !isNaN(parseFloat(str));
}

// Helper function to check if a string is an alphabet
function isAlphabet(str) {
    return /^[a-zA-Z]+$/.test(str);
}

// Helper function to check if a string is a special character
function isSpecialCharacter(str) {
    return /^[^a-zA-Z0-9\s]+$/.test(str);
}

// Helper function to generate user_id
function generateUserId(fullName) {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    return `${fullName.toLowerCase()}_${day}${month}${year}`;
}

// GET endpoint for testing in browser
app.get('/bfhl', (req, res) => {
    res.json({
        message: 'BFHL API is working!',
        instructions: 'Use POST method to test the API',
        example_request: {
            method: 'POST',
            url: '/bfhl',
            headers: { 'Content-Type': 'application/json' },
            body: { data: ['a', '1', '334', '4', 'R', '$'] }
        },
        example_response: {
            is_success: true,
            user_id: generateUserId("seshinkarthiga"),
            email: "seshinkarthiga@xyz.com",
            roll_number: "ABCD123",
            odd_numbers: ["1"],
            even_numbers: ["334", "4"],
            alphabets: ["A", "R"],
            special_characters: ["$"],
            sum: "339",
            concat_string: "Ra"
        }
    });
});

// Main API endpoint (POST)
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;
        
        // Validate input
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: 'Data must be an array'
            });
        }

        // Process the data
        const evenNumbers = [];
        const oddNumbers = [];
        const alphabets = [];
        const specialCharacters = [];
        let sum = 0;
        const allAlphabets = [];

        data.forEach(item => {
            const str = String(item);
            
            if (isNumber(str)) {
                const num = parseInt(str);
                if (num % 2 === 0) {
                    evenNumbers.push(str);
                } else {
                    oddNumbers.push(str);
                }
                sum += num;
            } else if (isAlphabet(str)) {
                alphabets.push(str.toUpperCase());
                allAlphabets.push(str);
            } else if (isSpecialCharacter(str)) {
                specialCharacters.push(str);
            }
        });

        // Generate concatenated string with alternating caps in reverse order
        let concatString = '';
        const reversedAlphabets = allAlphabets.reverse();
        reversedAlphabets.forEach((char, index) => {
            if (index % 2 === 0) {
                concatString += char.toUpperCase();
            } else {
                concatString += char.toLowerCase();
            }
        });

        // Generate response
        const response = {
            is_success: true,
            user_id: generateUserId("seshinkarthiga"),
            email: "seshinkarthiga@xyz.com",
            roll_number: "ABCD123",
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets,
            special_characters: specialCharacters,
            sum: String(sum),
            concat_string: concatString
        };

        res.status(200).json(response);

    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            error: 'Internal server error'
        });
    }
});

// Health check endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'BFHL API is running',
        endpoint: '/bfhl',
        method: 'POST',
        test_in_browser: 'GET /bfhl'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/bfhl`);
    console.log(`Test in browser: http://localhost:${PORT}/bfhl`);
});

module.exports = app; 
const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

// Test cases from the requirements
const testCases = [
    {
        name: "Example A",
        data: ["a", "1", "334", "4", "R", "$"],
        expected: {
            odd_numbers: ["1"],
            even_numbers: ["334", "4"],
            alphabets: ["A", "R"],
            special_characters: ["$"],
            sum: "339"
        }
    },
    {
        name: "Example B",
        data: ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"],
        expected: {
            odd_numbers: ["5"],
            even_numbers: ["2", "4", "92"],
            alphabets: ["A", "Y", "B"],
            special_characters: ["&", "-", "*"],
            sum: "103"
        }
    },
    {
        name: "Example C",
        data: ["A", "ABcD", "DOE"],
        expected: {
            odd_numbers: [],
            even_numbers: [],
            alphabets: ["A", "ABCD", "DOE"],
            special_characters: [],
            sum: "0"
        }
    }
];

async function testAPI() {
    console.log('🚀 Starting API tests...\n');
    
    for (const testCase of testCases) {
        try {
            console.log(`📝 Testing: ${testCase.name}`);
            console.log(`Input: ${JSON.stringify(testCase.data)}`);
            
            const response = await axios.post(`${BASE_URL}/bfhl`, {
                data: testCase.data
            });
            
            console.log(`✅ Status: ${response.status}`);
            console.log(`Response: ${JSON.stringify(response.data, null, 2)}`);
            
            // Basic validation
            if (response.data.is_success === true) {
                console.log('✅ is_success is true');
            } else {
                console.log('❌ is_success should be true');
            }
            
            if (response.data.user_id && response.data.user_id.includes('seshinkarthiga')) {
                console.log('✅ user_id format is correct');
            } else {
                console.log('❌ user_id format is incorrect');
            }
            
            console.log('---\n');
            
        } catch (error) {
            console.error(`❌ Error testing ${testCase.name}:`, error.message);
            console.log('---\n');
        }
    }
    
    console.log('🏁 Testing completed!');
}

// Check if server is running
async function checkServer() {
    try {
        const response = await axios.get(BASE_URL);
        console.log('✅ Server is running');
        console.log(`Message: ${response.data.message}`);
        return true;
    } catch (error) {
        console.log('❌ Server is not running. Please start the server first:');
        console.log('npm start');
        return false;
    }
}

// Run tests
async function runTests() {
    const serverRunning = await checkServer();
    if (serverRunning) {
        await testAPI();
    }
}

// Run if this file is executed directly
if (require.main === module) {
    runTests();
}

module.exports = { testAPI, checkServer }; 
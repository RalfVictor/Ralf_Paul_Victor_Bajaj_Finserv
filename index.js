// index.js

const express = require('express');
const app = express();

// Middleware to parse JSON request bodies, a standard practice for APIs.
app.use(express.json());

// Define the POST route for /bfhl as required. [cite: 29, 30]
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;

        // Gracefully handle cases where the 'data' key is missing or not an array. [cite: 27]
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                user_id: "ralf_paul_victor_01062004", // Replace with your details
                error_message: "Invalid input. The 'data' key must be provided as an array."
            });
        }

        // Initialize arrays and variables to store the processed data. [cite: 9, 10, 11, 12, 13]
        const odd_numbers = [];
        const even_numbers = [];
        const alphabets = [];
        const special_characters = [];
        let sum = 0;
        const all_chars_for_concat = [];

        // Iterate through each item in the input array.
        data.forEach(item => {
            // Check if the item is a number.
            if (!isNaN(item) && !isNaN(parseFloat(item))) {
                const num = Number(item);
                sum += num;
                if (num % 2 === 0) {
                    even_numbers.push(String(item)); // Numbers must be returned as strings [cite: 39]
                } else {
                    odd_numbers.push(String(item)); // Numbers must be returned as strings [cite: 39]
                }
            }
            // Check if the item is composed only of alphabetic characters.
            else if (/^[a-zA-Z]+$/.test(item)) {
                alphabets.push(item.toUpperCase()); // Alphabets must be in uppercase [cite: 11]
                for (const char of item) {
                    all_chars_for_concat.push(char);
                }
            }
            // Otherwise, it's classified as a special character.
            else {
                special_characters.push(item);
            }
        });

        // Logic for the concatenated string: reverse and apply alternating caps. [cite: 14]
        const reversed_chars = all_chars_for_concat.reverse();
        const concat_string = reversed_chars.map((char, index) => {
            return index % 2 === 0 ? char.toUpperCase() : char.toLowerCase();
        }).join('');

        // Construct the final response object.
        const response = {
            is_success: true, // Mark the operation as successful [cite: 26]
            user_id: "ralf_paul_victor_01062004", // Replace with your full_name_ddmmyyyy [cite: 23]
            email: "ralfpaul.victor2022@vitstudent.ac.in", // Replace with your email [cite: 7]
            roll_number: "22BEC1222", // Replace with your roll number [cite: 8]
            odd_numbers,
            even_numbers,
            alphabets,
            special_characters,
            sum: String(sum), // The sum must also be returned as a string [cite: 57]
            concat_string
        };

        // Send the successful response with a 200 status code. [cite: 31]
        res.status(200).json(response);

    } catch (error) {
        // Handle any unexpected server errors. [cite: 27]
        res.status(500).json({
            is_success: false,
            user_id: "ralf_paul_victor_01062004", // Replace with your details
            error_message: `An internal server error occurred: ${error.message}`
        });
    }
});

// Use the PORT from environment variables for hosting, with a default for local testing.
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Server is running on port ${PORT}`);
});
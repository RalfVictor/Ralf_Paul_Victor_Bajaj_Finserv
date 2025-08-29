const express = require('express');
const app = express();


app.use(express.json());


app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;

        
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                user_id: "ralf_paul_victor_01062004", 
                error_message: "Invalid input. The 'data' key must be provided as an array."
            });
        }

        
        const odd_numbers = [];
        const even_numbers = [];
        const alphabets = [];
        const special_characters = [];
        let sum = 0;
        const all_chars_for_concat = [];

        
        data.forEach(item => {
            
            if (!isNaN(item) && !isNaN(parseFloat(item))) {
                const num = Number(item);
                sum += num;
                if (num % 2 === 0) {
                    even_numbers.push(String(item)); 
                } else {
                    odd_numbers.push(String(item)); 
                }
            }
            
            else if (/^[a-zA-Z]+$/.test(item)) {
                alphabets.push(item.toUpperCase()); 
                for (const char of item) {
                    all_chars_for_concat.push(char);
                }
            }
            
            else {
                special_characters.push(item);
            }
        });

        
        const reversed_chars = all_chars_for_concat.reverse();
        const concat_string = reversed_chars.map((char, index) => {
            return index % 2 === 0 ? char.toUpperCase() : char.toLowerCase();
        }).join('');

        
        const response = {
            is_success: true, 
            user_id: "ralf_paul_victor_01062004", 
            email: "ralfpaul.victor2022@vitstudent.ac.in", 
            roll_number: "22BEC1222",
            odd_numbers,
            even_numbers,
            alphabets,
            special_characters,
            sum: String(sum), 
            concat_string
        };


        res.status(200).json(response);

    } catch (error) {

        res.status(500).json({
            is_success: false,
            user_id: "ralf_paul_victor_01062004",
            error_message: `An internal server error occurred: ${error.message}`
        });
    }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Server is running on port ${PORT}`);
});
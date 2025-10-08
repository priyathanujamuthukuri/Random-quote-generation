
        // 1. DEFINE THE QUOTE DATA
     
        const quotes = [
            {
                text: "The only way to do great work is to love what you do.",
                author: "Steve Jobs"
            },
            {
                text: "Strive not to be a success, but rather to be of value.",
                author: "Albert Einstein"
            },
            {
                text: "The mind is everything. What you think you become.",
                author: "Buddha"
            },
            {
                text: "An unexamined life is not worth living.",
                author: "Socrates"
            },
            {
                text: "Your time is limited, so don’t waste it living someone else’s life.",
                author: "Steve Jobs"
            },
            {
                text: "I have not failed. I've just found 10,000 ways that won't work.",
                author: "Thomas A. Edison"
            },
            {
                text: "The future belongs to those who believe in the beauty of their dreams.",
                author: "Eleanor Roosevelt"
            },
            {
                text: "It is during our darkest moments that we must focus to see the light.",
                author: "Aristotle"
            }
        ];

 
        // 2. DEFINE CSS STYLES AS A JAVASCRIPT STRING
       
        const styles = `
            /* General Body and Background Styles */
            body {
                font-family: 'Georgia', serif;
                /* Use a beautiful, high-resolution background image */
                background-image: url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80');
                background-size: cover;
                background-position: center;
                background-repeat: no-repeat;
                background-attachment: fixed;
                margin: 0;
                height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
            }

            /* Quote Container Styling */
            .quote-container {
                background-color: rgba(255, 255, 255, 0.85); /* Semi-transparent white background */
                backdrop-filter: blur(10px); /* Modern glass-morphism effect */
                padding: 40px;
                border-radius: 15px;
                box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
                max-width: 600px;
                text-align: center;
                border: 1px solid rgba(255, 255, 255, 0.18);
            }

            /* Quote Text Styling */
            #quote-display {
                font-size: 1.8em;
                font-style: italic;
                color: #333;
                margin-bottom: 20px;
                line-height: 1.4;
            }

            /* Author Styling */
            #author-display {
                font-size: 1.2em;
                color: #555;
                font-weight: bold;
                margin-bottom: 30px;
            }

            /* Button Styling */
            #new-quote-btn {
                background-color: #007BFF;
                color: white;
                border: none;
                padding: 12px 25px;
                font-size: 1em;
                border-radius: 50px;
                cursor: pointer;
                transition: all 0.3s ease;
                box-shadow: 0 4px 15px rgba(0, 123, 255, 0.4);
            }

            #new-quote-btn:hover {
                background-color: #0056b3;
                transform: translateY(-2px);
                box-shadow: 0 6px 20px rgba(0, 123, 255, 0.5);
            }
        `;

        // 3. INJECT CSS INTO THE DOCUMENT
      
        const styleSheet = document.createElement("style");
        styleSheet.innerText = styles;
        document.head.appendChild(styleSheet);


       
        // 4. CREATE HTML ELEMENTS WITH JAVASCRIPT
   

        // Main container
        const container = document.createElement('div');
        container.className = 'quote-container';

        // Element to display the quote text
        const quoteElement = document.createElement('blockquote');
        quoteElement.id = 'quote-display';

        // Element to display the author
        const authorElement = document.createElement('p');
        authorElement.id = 'author-display';

        // Button to generate a new quote
        const newQuoteButton = document.createElement('button');
        newQuoteButton.id = 'new-quote-btn';
        newQuoteButton.textContent = 'New Quote';

        // Assemble the page structure
        container.appendChild(quoteElement);
        container.appendChild(authorElement);
        container.appendChild(newQuoteButton);

        // Add the fully built container to the page's body
        document.body.appendChild(container);


        // 5. IMPLEMENT THE GENERATOR LOGIC
      

        // Function to get a random quote from the array
        function getRandomQuote() {
            const randomIndex = Math.floor(Math.random() * quotes.length);
            return quotes[randomIndex];
        }

        // Function to display a quote on the page
        function displayQuote(quote) {
            quoteElement.textContent = `"${quote.text}"`;
            authorElement.textContent = `— ${quote.author}`;
        }

        // Add a click event listener to the button
        newQuoteButton.addEventListener('click', () => {
            const newQuote = getRandomQuote();
            displayQuote(newQuote);
        });


        // 6. DISPLAY AN INITIAL QUOTE ON PAGE LOAD
        
        const initialQuote = getRandomQuote();
        displayQuote(initialQuote);

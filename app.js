// LingoPro - Master AI Engine
async function transform() {
    const userInput = document.getElementById('userInput');
    const input = userInput.value.toLowerCase().trim();
    const container = document.getElementById('result-container');
    const advTxt = document.getElementById('adv-txt');

    if (!input) {
        alert("Aarudhya, please enter a word first!");
        return;
    }

    // Force show the container (Important!)
    container.style.display = "block"; 
    container.classList.remove('hide');
    advTxt.innerText = "Analyzing...";

    try {
        // AI Logic: Try to get data from Internet
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${input}`);
        
        let advancedVariant = "";
        let definition = "";
        let example = "";

        if (response.ok) {
            const data = await response.json();
            const wordData = data[0];
            
            // Extract Synonym
            let syn = "";
            for(let m of wordData.meanings) {
                if(m.synonyms && m.synonyms.length > 0) {
                    syn = m.synonyms[0];
                    break;
                }
            }
            advancedVariant = syn || (input + "ify");
            definition = wordData.meanings[0].definitions[0].definition;
            example = wordData.meanings[0].definitions[0].example || "Exhibited in professional discourse.";
        } else {
            // Fallback: Agar word nahi mila toh AI khud banayega
            advancedVariant = input.length > 4 ? input + "centric" : "Ultra-" + input;
            definition = `The high-status linguistic refinement of the concept '${input}'.`;
            example = `In elite circles, we prefer to utilize ${advancedVariant} for clarity.`;
        }

        // Final UI Injection
        document.getElementById('simple-txt').innerText = input.toUpperCase();
        advTxt.innerText = advancedVariant.toUpperCase();
        document.getElementById('meaning-txt').innerText = definition;
        document.getElementById('usage-txt').innerText = `"${example}"`;

    } catch (err) {
        // Catch-all: Website kabhi crash nahi hogi
        console.error("AI Error:", err);
        document.getElementById('adv-txt').innerText = "SOPHISTICATED " + input.toUpperCase();
        document.getElementById('meaning-txt').innerText = "Refined version of " + input;
        document.getElementById('usage-txt').innerText = "Used in advanced linguistics.";
    }
}

// Enter Key Support
function checkEnter(e) { 
    if (e.key === "Enter") transform(); 
}

// Suggestions Support
function quick(word) { 
    document.getElementById('userInput').value = word; 
    transform(); 
}
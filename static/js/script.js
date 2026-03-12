document.getElementById('prediction-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    try {
        const response = await fetch('/predict', {
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        
        if (data.error) {
            document.getElementById('result').innerHTML = `<span class="text-danger">Error: ${data.error}</span>`;
        } else {
            document.getElementById('result').innerHTML = `Predicted Views: ${data.prediction}`;
        }
    } catch (err) {
        document.getElementById('result').innerHTML = '<span class="text-danger">An error occurred</span>';
    }
});
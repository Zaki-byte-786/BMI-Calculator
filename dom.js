const form = document.querySelector('form');

form.addEventListener('submit', function(e){
    e.preventDefault();

    const height = parseFloat(document.querySelector('#height').value);
    const weight = parseFloat(document.querySelector('#weight').value);

    const results = document.querySelector('#results');

    if(height === '' || height <= 0 || isNaN(height)){
        results.textContent = `Please enter a valid height as the input is a ${height}`;
    }
    else if(weight === '' || weight <= 0 || isNaN(weight)){
        results.textContent = `Please enter a valid weight as the input is a ${weight}`;
    }
    else{
        const bmi = (weight / ((height * height) / 10000)).toFixed(2);
        results.textContent = `Your BMI is ${bmi}`;
        if(bmi < 18.5){
            results.textContent += ' (You are Underweight)';
        }
        else if(bmi >= 18.5 && bmi <= 24.9){
            results.textContent += ' (You have Normal weight)';
        }
        else{
            results.textContent += ' (You are Overweight)';
        }
    }
})
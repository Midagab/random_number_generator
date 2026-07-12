const minInput = document.getElementById('min');
const maxInput = document.getElementById('max');
const generateBtn = document.getElementById('generate-btn');
const resetBtn = document.getElementById('reset-btn');
const result = document.getElementById('result');
const status = document.getElementById('status');
const generator=()=>{
    const minVal = parseInt(minInput.value);
    const maxVal = parseInt(maxInput.value);
    if(minVal&&maxVal&&(maxVal>minVal)){
        const randomNumber=Math.floor(Math.random()*(maxVal-minVal+1)+minVal);
        result.textContent = randomNumber;
        status.textContent='';
    }
    else{
        status.textContent="Please enter a valid min and max value"
    }
}
const reset=()=>{
    minInput.value='';
    maxInput.value='';
    result.textContent='';
    status.textContent='';
}
generateBtn.addEventListener('click',generator);
resetBtn.addEventListener('click',reset);
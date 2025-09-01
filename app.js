
let count = Number(localStorage.getItem('counter-value')) || 0;
const value = document.querySelector('#value');
const btns = document.querySelectorAll('.btn');
const stepInput = document.getElementById('step');
const minInput = document.getElementById('min');
const maxInput = document.getElementById('max');
const historyList = document.getElementById('history');

let history = JSON.parse(localStorage.getItem('counter-history')) || [];

function updateValue(newValue, action) {
    const min = Number(minInput.value);
    const max = Number(maxInput.value);
    count = Math.max(min, Math.min(max, newValue));
    value.textContent = count;
    value.classList.add('animate');
    setTimeout(() => value.classList.remove('animate'), 200);
    // Color logic
    if (count > 0) {
        value.style.color = 'blue';
    } else if (count < 0) {
        value.style.color = 'orange';
    } else {
        value.style.color = 'aqua';
    }
    // Save to localStorage
    localStorage.setItem('counter-value', count);
    // Add to history
    if (action) {
        const entry = `${new Date().toLocaleTimeString()}: ${action} → ${count}`;
        history.unshift(entry);
        if (history.length > 10) history.pop();
        localStorage.setItem('counter-history', JSON.stringify(history));
        renderHistory();
    }
}

function renderHistory() {
    historyList.innerHTML = '';
    history.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        historyList.appendChild(li);
    });
}

btns.forEach(btn => {
    btn.addEventListener('click', function (e) {
        const styles = e.currentTarget.classList;
        const step = Number(stepInput.value) || 1;
        if (styles.contains('decrease')) {
            updateValue(count - step, `Decrease by ${step}`);
        } else if (styles.contains('increase')) {
            updateValue(count + step, `Increase by ${step}`);
        } else {
            updateValue(0, 'Reset');
        }
    });
});

// Keyboard shortcuts
document.addEventListener('keydown', function (e) {
    if (e.key === '+') {
        updateValue(count + Number(stepInput.value), `Increase by ${stepInput.value}`);
    } else if (e.key === '-') {
        updateValue(count - Number(stepInput.value), `Decrease by ${stepInput.value}`);
    } else if (e.key === '0') {
        updateValue(0, 'Reset');
    }
});

// Update counter if min/max/step changes
[minInput, maxInput, stepInput].forEach(input => {
    input.addEventListener('change', () => {
        updateValue(count, 'Update settings');
    });
});

// Initial render
updateValue(count);
renderHistory();
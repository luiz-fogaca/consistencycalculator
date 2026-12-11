const form = document.getElementById('formtochoose');
const display = document.getElementById('c');
const displayscreen = document.getElementById('displayscreen');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const cb = parseFloat(document.getElementById('cb').value);
    const db = parseFloat(document.getElementById('db').value);
    const s = parseFloat(document.getElementById('s').value);
    const r = parseFloat(document.getElementById('r').value);
    const d = parseFloat(document.getElementById('d').value);

    const c = (cb * db + Math.min((s / r), 1)) / d;

    display.textContent = c;

    displayscreen.hidden = false;
    form.hidden = true;
})
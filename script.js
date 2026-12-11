const form = document.getElementById('formtochoose');
const display = document.getElementById('c');
const displayscreen = document.getElementById('displayscreen');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const cb = parseFloat(document.getElementById('cb').value);
    let s = parseFloat(document.getElementById('s').value);
    let r = parseFloat(document.getElementById('r').value);
    let d = parseFloat(document.getElementById('d').value);

    if (r === 0) {
        r = 1;
        s = 1;
    }
    if (d === 0) {
        d = 1;
    }

    const c = (cb * (d - 1) + Math.min((s / r), 1)) / d;

    display.textContent = Math.round(c * 1000) / 1000;

    displayscreen.hidden = false;
    form.hidden = true;
})

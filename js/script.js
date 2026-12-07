// 1. Phone menu button
const menu = document.getElementById('menu');
document.getElementById('menu-btn').onclick = () => menu.classList.toggle('open');
menu.onclick = () => menu.classList.remove('open');

// 2. Order form
const PRICE = 6;

const form = document.getElementById('order-form');
const quantity = document.getElementById('quantity');
const method = document.getElementById('method');
const roomLabel = document.getElementById('room-label');
const date = document.getElementById('date');

// Can't pick a date in the past
date.min = new Date().toISOString().slice(0, 10);

// Show the total (and save it in the hidden field so it is emailed too)
function updateTotal() {
    const total = '₱' + quantity.value * PRICE;
    document.getElementById('total').textContent = total;
    document.getElementById('total-field').value = total;
}
quantity.oninput = updateTotal;

// Show the room box only for delivery
method.onchange = () => {
    roomLabel.hidden = method.value !== 'Classroom delivery';
};

// Check the form, then let it send to our email
form.onsubmit = (e) => {
    const room = document.getElementById('room').value;
    if (method.value === 'Classroom delivery' && room.trim() === '') {
        e.preventDefault();
        alert('Please enter your grade, section and room.');
        return;
    }
    updateTotal();
};

// After sending, FormSubmit brings the customer back here with #thanks
if (window.location.hash === '#thanks') {
    alert('Order sent! We will contact you soon.');
    history.replaceState(null, '', window.location.pathname + '#order');
}
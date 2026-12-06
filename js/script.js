// 1. Phone menu button
const menu = document.getElementById('menu');
document.getElementById('menu-btn').onclick = () => menu.classList.toggle('open');
menu.onclick = () => menu.classList.remove('open');

// 2. Order form
const PRICE = 6;
const PHONE = '0994 472 0396';
const EMAIL = 'veruladecerien@gmail.com';

const form = document.getElementById('order-form');
const quantity = document.getElementById('quantity');
const method = document.getElementById('method');
const roomLabel = document.getElementById('room-label');
const date = document.getElementById('date');

// Can't pick a date in the past
date.min = new Date().toISOString().slice(0, 10);

// Show the total
function updateTotal() {
    document.getElementById('total').textContent = '₱' + quantity.value * PRICE;
}
quantity.oninput = updateTotal;

// Show the room box only for delivery
method.onchange = () => {
    roomLabel.hidden = method.value !== 'Classroom delivery';
};

// Send the order to our email
form.onsubmit = (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const room = document.getElementById('room').value;

    if (method.value === 'Classroom delivery' && room.trim() === '') {
        alert('Please enter your grade, section and room.');
        return;
    }

    let message =
        'Hello YemaKal! I would like to order.\n' +
        'Name: ' + name + '\n' +
        'Quantity: ' + quantity.value + ' pcs\n' +
        'Total: ₱' + quantity.value * PRICE + '\n' +
        'Date: ' + date.value + '\n' +
        'Method: ' + method.value;

    if (method.value === 'Classroom delivery') {
        message += '\nRoom: ' + room;
    }

    fetch('https://formsubmit.co/ajax/' + EMAIL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
            _subject: 'New YemaKal order from ' + name,
            _captcha: 'false',
            message: message
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log(data);
        if (data.success === 'true' || data.success === true) {
            alert('Order sent! We will contact you soon.');
            form.reset();
            roomLabel.hidden = true;
            quantity.value = 10;
            updateTotal();
        } else {
            alert('Not sent: ' + data.message);
        }
    })
    .catch(err => {
        console.log(err);
        alert('Could not send the order. Please text us at ' + PHONE + '.');
    });
};
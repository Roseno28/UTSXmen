document.querySelectorAll('.package-option').forEach(option => {
    option.addEventListener('click', function () {

        document.querySelectorAll('.package-option')
        .forEach(o => o.classList.remove('selected'));

        this.classList.add('selected');

        const price = parseInt(this.dataset.price);
        document.getElementById('paket').value = this.dataset.value;

        document.getElementById('ticket-price').textContent =
            'Rp ' + price.toLocaleString('id-ID');

        document.getElementById('total-price').textContent =
            'Rp ' + (price + 10000).toLocaleString('id-ID');
    });
});

document.getElementById('X-Men-form').addEventListener('submit', e => {
    e.preventDefault();
    alert('Pendaftaran mutan berhasil! Selamat datang di X-Men.');
});

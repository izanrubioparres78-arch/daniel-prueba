// Jijonenca — lógica de la carta digital
// Permite marcar un tamaño por producto y ver un resumen en la barra inferior.

document.addEventListener('DOMContentLoaded', () => {
  const groups = document.querySelectorAll('.tickets');
  const bar = document.getElementById('selectionBar');
  const barText = document.getElementById('selectionText');
  const closeBtn = document.getElementById('selectionClose');

  // Guarda la selección activa por producto: { "Cucurucho": {size, price}, ... }
  const selection = {};

  function parsePrice(str) {
    return parseFloat(str.replace(',', '.'));
  }

  function formatPrice(num) {
    return num.toFixed(2).replace('.', ',');
  }

  function updateBar() {
    const items = Object.entries(selection);

    if (items.length === 0) {
      bar.classList.remove('is-visible');
      return;
    }

    const total = items.reduce((sum, [, v]) => sum + parsePrice(v.price), 0);
    const summary = items
      .map(([product, v]) => `${product} ${v.size}`)
      .join(' · ');

    barText.innerHTML = `<strong>${summary}</strong> — Total ${formatPrice(total)}€`;
    bar.classList.add('is-visible');
  }

  groups.forEach((group) => {
    const product = group.dataset.product;
    const tickets = group.querySelectorAll('.ticket');

    tickets.forEach((ticket) => {
      ticket.addEventListener('click', () => {
        const alreadySelected = ticket.classList.contains('is-selected');

        // Quita la selección previa dentro del mismo producto
        tickets.forEach((t) => t.classList.remove('is-selected'));

        if (alreadySelected) {
          // Si se pulsa el mismo tamaño otra vez, se deselecciona
          delete selection[product];
        } else {
          ticket.classList.add('is-selected');
          selection[product] = {
            size: ticket.dataset.size,
            price: ticket.dataset.price,
          };
        }

        updateBar();
      });
    });
  });

  closeBtn.addEventListener('click', () => {
    Object.keys(selection).forEach((key) => delete selection[key]);
    document.querySelectorAll('.ticket.is-selected').forEach((t) =>
      t.classList.remove('is-selected')
    );
    bar.classList.remove('is-visible');
  });
});

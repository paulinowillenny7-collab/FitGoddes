let indice = 0;

function moverCarrusel() {
  const carrusel = document.getElementById("carrusel");

  if (!carrusel) return;

  const total = carrusel.children.length;

  indice++;

  if (indice >= total) {
    indice = 0;
  }

  carrusel.style.transform = `translateX(-${indice * 100}%)`;
}

setInterval(moverCarrusel, 3000);






let fgCart = [];

function fgCartToggle() {
    const panel = document.getElementById("fgCartPanel");
    panel.style.display = panel.style.display === "block" ? "none" : "block";
}

function fgAddToCart(name, price) {
    fgCart.push({ name, price });
    fgUpdateCart();
}

function fgRemoveItem(index) {
    fgCart.splice(index, 1);
    fgUpdateCart();
}

function fgUpdateCart() {
    const itemsContainer = document.getElementById("fgCartItems");
    const totalElement = document.getElementById("fgCartTotal");
    const countElement = document.getElementById("fgCartCount");

    itemsContainer.innerHTML = "";
    let total = 0;

    fgCart.forEach((item, index) => {
        total += item.price;

        itemsContainer.innerHTML += `
            <div class="fg-cart-item">
                <span>${item.name}</span>
                <span>$${item.price}</span>
                <button onclick="fgRemoveItem(${index})" style="background:none;border:none;color:#ff4da6;cursor:pointer;">❌</button>
            </div>
        `;
    });

    totalElement.textContent = "$" + total.toFixed(2);
    countElement.textContent = fgCart.length;
}
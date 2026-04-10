let count = 0;
const cartCountElement = document.getElementById('cart-count');
const addButtons = document.querySelectorAll('.add-to-cart');

addButtons.forEach(button => {
    button.addEventListener('click', () => {
        count++;
        cartCountElement.innerText = count;
        
        // Brief feedback effect
        button.innerText = "Added!";
        button.style.backgroundColor = "#ffa41c";
        
        setTimeout(() => {
            button.innerText = "Add to Cart";
            button.style.backgroundColor = "#ffd814";
        }, 1000);
    });
});
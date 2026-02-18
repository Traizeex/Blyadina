const strangerCards = [
    { title: 'Апельсин', price: 1000 },
    { title: 'Гранат', price: 1000 },
    { title: 'Яблоко', price: 1000 },
    { title: 'Виноград', price: 1000 },
    { title: 'Вишня', price: 1000 },

];

const cardsSquare = document.querySelector('.square');

strangerCards.forEach((strangerCard) => {
    // console.log(strangerCard);
    const cardElement = document.createElement('div');
    cardElement.classList.add('sCard');

    cardElement.innerHTML =
        `<h2>${strangerCard.title}</h2> 
        <p>Цена: ${strangerCard.price} монет</p>
        <button class="Buy">Купить</button>
        `

    cardsSquare.appendChild(cardElement);


});





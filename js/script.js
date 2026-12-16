const middleCard = document.querySelector('.promo__card:nth-child(2)');
console.log(middleCard);


const toggleButton = document.querySelector('.promo__toggle');


toggleButton.addEventListener('click', function () {
  const isHidden = middleCard.classList.toggle('promo__card--hidden');

  if (isHidden) {
    toggleButton.textContent = 'Show finance offer';
    toggleButton.setAttribute('aria-expanded', 'false');
  } else {
    toggleButton.textContent = 'Hide finance offer';
    toggleButton.setAttribute('aria-expanded', 'true');
  }
});
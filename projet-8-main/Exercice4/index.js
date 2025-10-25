const btn = document.getElementById('myButton')

btn.addEventListener('click', () => {
    const newP = document.createElement('p')
    newP.textContent = 'Bonjour, vous avez cliqué sur le bouton !'

    btn.parentNode.insertBefore(newP, btn.nextElementSibling);
}) 
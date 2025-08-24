// stadikes ASYNCHRONOUS


async function getJoke(category) {
    const url = `https://v2.jokeapi.dev/joke/any?type=single&category=${category}`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const dataJoke = await response.json();
    return dataJoke; 
}


function updateUi(jokenya) {
    const cardTitle = document.querySelector('.card-title');
    const cardText = document.querySelector('.card-text');
    const figcaption = document.querySelector('.blockquote-footer');
    
    cardTitle.textContent = `Category Jokes: ${jokenya.category}`;
    cardText.textContent = `${jokenya.joke}`;
    figcaption.textContent = `Type Jokes: ${jokenya.type}`;
}

const submitBtn = document.querySelector('.submit-btn');
const moreJokeBtn = document.querySelector('.more-jokes');

submitBtn.addEventListener('click', async function () {
    try {
        const inputan = document.querySelector('input[name="kategori"]:checked');
        
        const joke = await getJoke(inputan.value);
        updateUi(joke);
        document.querySelector('#konten2').classList.remove('hidden');
        document.querySelector('#konten1').classList.add('hidden');

    } catch (error) {
        console.error('Terjadi kesalahan:', error);
    }
});

moreJokeBtn.addEventListener('click',  function () {
    document.querySelector('#konten1').classList.remove('hidden');
    document.querySelector('#konten2').classList.add('hidden');
});

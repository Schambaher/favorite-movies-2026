const cardElement = document.getElementById('card');
const indicators = Array.from(document.querySelectorAll('.indicators label'));

const modal = document.getElementById('trailerModal');
const trailerFrame = document.getElementById('trailerFrame');
const modalTitle = document.getElementById('modalTitle');
const closeModalBtn = document.getElementById('closeModal');
// const playBtn = document.querySelector('.play-btn');

let number = 0;


const movies = [ 
    {
        id: 0,
        imagen: "image/la odisea.jpg",
        nombre: "The Odyssey (2026)",
        director: "Christopher Nolan",
        trailer: "https://www.youtube.com/embed/7GxoGRGkhBQ?si=Xz4VyTNPclXNcPkp"
    },
    {
        id: 1,
        imagen: "image/piderman.jpg",
        nombre: "Spider-Man: Brand New Day",
        director: "Destin Daniel Cretton",
        trailer: "https://www.youtube.com/embed/Pw1X-57Ms-8?si=3F_PMMEyAMOQWWeE"
    },
    {
        id: 2,
        imagen: "image/dune.jpg",
        nombre: "Dune: Part Three",
        director: "Denis Villeneuve",
        trailer: "https://www.youtube.com/embed/fQRnR3Pcp9o?si=iFSNjx-dx6LOLof"
    },
    {
        id: 3,
        imagen: "image/doomsday.webp",
        nombre: "Avengers: Doomsday",
        director: "Anthony Russo y Joe Russo",
        trailer: "https://www.youtube.com/embed/ygcH16d4v2w?si=a2mg2JqdMWhxg_6N"
    }
];

const card = (movie) => {
    return `
            <div class="thumbnail">
                <img src="${movie.imagen}" alt="${movie.nombre}">
                <button class="play-btn"><span></span></button>
            </div>

            <div class="card-content">
                <h2>${movie.nombre}</h2>
                <p>${movie.director}</p>
            </div>`
};

const establecerCard = (movie) => {
    cardElement.innerHTML = card(movie);
}

const prev = () => {
    number -= 1;
    if (number < 0 ){
        alert('No hay mas elementos antes');
        number = 0;
    } 
    establecerCard(movies[number])
}

const next = () => {
    number += 1;
    if (number > 3){
        alert('No hay mas elementos despues');
        number = 3
    }
    establecerCard(movies[number])
}

indicators.forEach((indicator, idx) =>{
    indicator.addEventListener('click', e =>{
        number = idx;
        establecerCard(movies[idx]);
    })
});

const openModal = () => {
    const movie = movies[number];
    trailerFrame.src = movie.trailer;
    modalTitle.textContent = movie.nombre;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
};


const closeModal = () => {
    modal.classList.remove('open');
    trailerFrame.src = ''; 
    document.body.style.overflow = '';
};

// playBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);

cardElement.addEventListener('click', (e) => {
    const clickedPlayBtn = e.target.closest('.play-btn');
    if (!clickedPlayBtn) return;
    openModal();
});

// Cerrar al hacer clic en el fondo oscuro (no dentro del video)
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});
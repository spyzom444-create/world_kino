   const themeBtn = document.getElementById('themeBtn');

  themeBtn.addEventListener('click',()=>{
    document.body.classList.toggle('light');

    if(document.body.classList.contains('light')){
      localStorage.setItem('theme','light');
    }else{
      localStorage.setItem('theme','dark');
    }
  });

  if(localStorage.getItem('theme') === 'light'){
    document.body.classList.add('light');
  }

  const addMovie = document.getElementById('addMovie');
  const movieInput = document.getElementById('movieInput');
  const moviesList = document.getElementById('moviesList');

  addMovie.addEventListener('click',()=>{

    const movieName = movieInput.value.trim();

    if(movieName === ''){
      alert('Введите название фильма');
      return;
    }

    const card = document.createElement('div');

    card.className = 'card movie-card';

    card.innerHTML = `
      <img src="https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1200&auto=format&fit=crop">
      <div class="movie-content">
        <h3>${movieName}</h3>
        <p>Новый фильм добавлен пользователем.</p>
        <div class="rating">★★★★☆</div>
      </div>
    `;

    moviesList.appendChild(card);
    movieInput.value = '';
  });

  const form = document.getElementById('contactForm');

  form.addEventListener('submit',(e)=>{
    e.preventDefault();

    const email = document.getElementById('email').value;
    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(pattern)){
      alert('Введите корректный email');
      return;
    }

    alert('Сообщение отправлено успешно');
    form.reset();
  });
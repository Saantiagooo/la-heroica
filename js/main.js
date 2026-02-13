
// ===============================
// PLANES
// ===============================
const planesGrid = document.getElementById('planesGrid');

if (planesGrid) {

  planesGrid.innerHTML = '<p>Cargando planes...</p>';

  fetch('data/planes.json')
    .then(res => res.json())
    .then(data => {

      planesGrid.innerHTML = '';

      data.forEach(plan => {
        console.log("creando plan:", plan.titulo);


        const card = document.createElement('article');
        card.className = 'card';

        card.innerHTML = `
        <img src="${plan.imagenes[0]}" alt="${plan.titulo}">

        <div class="card-body">
        <h3>${plan.titulo}</h3>
        <p>${plan.descripcion}</p>
        <a href="plan.html?id=${plan.id}" class="card-btn">Ver más</a>
     </div>
    `;


        planesGrid.appendChild(card);
      });

    })
    .catch(err => console.error(err));
}


// ===============================
// HOTELES
// ===============================
const hotelesGrid = document.getElementById('hotelesGrid');

if (hotelesGrid) {

  hotelesGrid.innerHTML = '<p>Cargando hoteles...</p>';

  fetch('data/hoteles.json')
    .then(res => res.json())
    .then(data => {

      hotelesGrid.innerHTML = '';

      data.forEach(hotel => {

        const card = document.createElement('article');
        card.className = 'card';

        card.innerHTML = `
          <img src="${hotel.imagenes[0]}" alt="${hotel.titulo}">
          <div class="card-body">
            <h3>${hotel.titulo}</h3>
            <p>${hotel.descripcion}</p>
            <a href="hotel.html?id=${hotel.id}" class="card-btn">Ver más</a>
          </div>
        `;

        hotelesGrid.appendChild(card);

      });

    })
    .catch(err => console.error(err));
}

// ===============================
// PLAYAS
// ===============================
const playasGrid = document.getElementById('playasGrid');

if (playasGrid) {

  playasGrid.innerHTML = '<p>Cargando playas...</p>';

  fetch('data/playas.json')
    .then(res => res.json())
    .then(data => {

      playasGrid.innerHTML = '';

      data.forEach(playa => {

        const card = document.createElement('article');
        card.className = 'card';

        card.innerHTML = `
          <img src="${playa.imagenes[0]}" alt="${playa.titulo}">
          <div class="card-body">
            <h3>${playa.titulo}</h3>
            <p>${playa.descripcion}</p>
            <a href="playa.html?id=${playa.id}" class="card-btn">Ver más</a>
          </div>
        `;

        playasGrid.appendChild(card);
      });

    })
    .catch(err => console.error(err));
}

// ===============================
// ACTIVIDADES
// ===============================
const actividadesGrid = document.getElementById('actividadesGrid');

if (actividadesGrid) {

  actividadesGrid.innerHTML = '<p>Cargando actividades...</p>';

  fetch('data/actividades.json')
    .then(res => res.json())
    .then(data => {

      actividadesGrid.innerHTML = '';

      data.forEach(act => {

        const card = document.createElement('article');
        card.className = 'card';

        card.innerHTML = `
          <img src="${act.imagenes[0]}" alt="${act.titulo}">
          <div class="card-body">
            <h3>${act.titulo}</h3>
            <p>${act.descripcion}</p>
            <a href="actividad.html?id=${act.id}" class="card-btn">Ver más</a>
          </div>
        `;

        actividadesGrid.appendChild(card);
      });

    })
    .catch(err => console.error(err));
}



const musicas = [
  {
    titulo: 'Shape of You',
    artista: 'Ed Sheeran',
    capaUrl: 'https://link-para-capa1.com/shapeofyou.jpg'
  },
  {
    titulo: 'Blinding Lights',
    artista: 'The Weeknd',
    capaUrl: 'https://link-para-capa2.com/blindinglights.jpg'
  },
  {
    titulo: 'Levitating',
    artista: 'Dua Lipa',
    capaUrl: 'https://link-para-capa3.com/levitating.jpg'
  }
];

function exibirMusicas() {
  const lista = document.getElementById('lista-de-musicas');
  if (!lista) return;
  lista.innerHTML = '';
  musicas.forEach(musica => {
    const musicaHTML = `
      <div class="musica-item">
        <img src="${musica.capaUrl}" alt="Capa de ${musica.titulo}" class="capa-musica" />
        <div class="info-musica">
          <h3>${musica.titulo}</h3>
          <p>${musica.artista}</p>
        </div>
      </div>
    `;
    lista.insertAdjacentHTML('beforeend', musicaHTML);
  });
}
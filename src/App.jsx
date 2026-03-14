import React, { useState } from 'react';
import { movies } from './sahteVeri.js';
import KaydedilenlerListesi from './components/KaydedilenlerListesi';
import { Route, Switch } from 'react-router-dom';
import FilmListesi from './components/FilmListesi.jsx';
import Film from './components/Film.jsx';

export default function App() {
  const [saveMovies, setSaveMovies] = useState([]);
  const [filmler, setFilmler] = useState(movies);

  const KaydedilenlerListesineEkle = (movie) => {
    /* Görev: 2
    kaydedilmiş film listesine eklemek için bir click handle fonksiyonu yazın.
    aynı filmi 2. kez eklememeli.
    Kaydet butonunun olduğu component'e prop olarak gönderin.
    */
    const savedMovie = saveMovies.find((item) => item.id === movie.id);
    if (!savedMovie) {
      setSaveMovies([...saveMovies, movie]);
    }
  };

  return (
    <div>
      <KaydedilenlerListesi list={saveMovies} />
      {/* 
      Görev 3: 2 adet route tanımlayın.
      1. route '/' olacak ve FilmListesi component'ini yükleyecek ve buraya film listesini prop olarak yollayacak.
      2. route '/filmler/' parametresinden sonra 'id' parametresini alacak  (örnek: '/filmler/2', '/filmler/3' id dinamik olacak). Bu route 'Film' bileşenini yükleyecek.
      */}

      <Switch>
        <Route exact path="/">
          {' '}
          <FilmListesi movies={filmler} />
        </Route>
        <Route exact path="/filmler/:id">
          <Film KaydedilenlerListesineEkle={KaydedilenlerListesineEkle} />{' '}
        </Route>
      </Switch>
    </div>
  );
}

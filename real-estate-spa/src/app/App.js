import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import './App.css';
import MapView from '../features/mapView/MapView';
import Header from '../components/header/Header';
import Listings from '../features/listings/Listings';
import { fetchListings } from '../features/listings/listingsSlice';

function App() {
  const dispatch = useDispatch();
  useEffect(() => { dispatch(fetchListings()); }, [dispatch]);

  return (
    <div>
      <Header/>

      <main>
        <section className="layout">
          <MapView />
          <Listings />
        </section>
      </main>
    </div>
  );
}

export default App;

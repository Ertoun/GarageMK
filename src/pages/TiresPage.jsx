import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import SivPlateSearch from '../components/SivPlateSearch';

const TIRES_DATA = [
  {
    id: 'tire-1',
    season: 'ete',
    seasonLabel: '☀️ Pneu Été',
    seasonBadgeClass: 'ete',
    brand: 'MICHELIN',
    name: 'Pilot Sport 5',
    sizeTag: '205/55 R16 91V',
    width: '205',
    height: '55',
    diameter: 'R16',
    specs: '⛽ Adhérence A • 🌧️ Freinage A • 🔊 71dB',
    price: 115
  },
  {
    id: 'tire-2',
    season: 'ete',
    seasonLabel: '☀️ Pneu Été',
    seasonBadgeClass: 'ete',
    brand: 'CONTINENTAL',
    name: 'PremiumContact 7',
    sizeTag: '215/55 R17 94W',
    width: '215',
    height: '55',
    diameter: 'R17',
    specs: '⛽ Adhérence B • 🌧️ Freinage A • 🔊 70dB',
    price: 109
  },
  {
    id: 'tire-3',
    season: '4saisons',
    seasonLabel: '🌦️ 4 Saisons (3PMSF)',
    seasonBadgeClass: 'saisons',
    brand: 'MICHELIN',
    name: 'CrossClimate 2',
    sizeTag: '205/55 R16 94V',
    width: '205',
    height: '55',
    diameter: 'R16',
    specs: '⛽ Adhérence B • ❄️ Neige Homologué • 🔊 69dB',
    price: 125
  },
  {
    id: 'tire-4',
    season: 'hiver',
    seasonLabel: '❄️ Pneu Hiver',
    seasonBadgeClass: 'hiver',
    brand: 'BRIDGESTONE',
    name: 'Blizzak LM005',
    sizeTag: '205/55 R16 91H',
    width: '205',
    height: '55',
    diameter: 'R16',
    specs: '⛽ Adhérence C • 🌧️ Pluie & Verglas A • 🔊 71dB',
    price: 98
  },
  {
    id: 'tire-5',
    season: 'hiver',
    seasonLabel: '❄️ Pneu Hiver',
    seasonBadgeClass: 'hiver',
    brand: 'GOODYEAR',
    name: 'UltraGrip 9+',
    sizeTag: '195/65 R15 91T',
    width: '195',
    height: '65',
    diameter: 'R15',
    specs: '⛽ Adhérence B • ❄️ Traction Neige • 🔊 69dB',
    price: 84
  },
  {
    id: 'tire-6',
    season: '4saisons',
    seasonLabel: '🌦️ 4 Saisons',
    seasonBadgeClass: 'saisons',
    brand: 'PIRELLI',
    name: 'Cinturato All Season SF2',
    sizeTag: '225/45 R18 95Y',
    width: '225',
    height: '45',
    diameter: 'R18',
    specs: '⛽ Adhérence B • 🌧️ Freinage B • 🔊 68dB',
    price: 139
  }
];

export default function TiresPage() {
  const { addTires, filterDimensions, setFilterDimensions } = useCart();
  const [seasonFilter, setSeasonFilter] = useState('all');

  const filteredTires = TIRES_DATA.filter((tire) => {
    const seasonMatch = seasonFilter === 'all' || tire.season === seasonFilter;
    const widthMatch = filterDimensions.width === 'all' || tire.width === filterDimensions.width;
    const heightMatch = filterDimensions.height === 'all' || tire.height === filterDimensions.height;
    const diameterMatch = filterDimensions.diameter === 'all' || tire.diameter === filterDimensions.diameter;

    return seasonMatch && widthMatch && heightMatch && diameterMatch;
  });

  const resetFilters = () => {
    setSeasonFilter('all');
    setFilterDimensions({ width: 'all', height: 'all', diameter: 'all' });
  };

  return (
    <div>
      {/* SIV SEARCH */}
      <section className="section section-plate-search">
        <div className="container">
          <SivPlateSearch />
        </div>
      </section>

      {/* CATALOGUE DE PNEUS */}
      <section className="section section-dark" id="pneus">
        <div className="container">
          <div className="section-header center">
            <span className="section-tag">Pneumatiques Neufs & Disponibilité</span>
            <h2>Catalogue de Pneus en Stock au Garage MK</h2>
            <p>Les plus grandes marques garanties au meilleur tarif garagiste à Dampierre-en-Burly.</p>
          </div>

          {/* Filtres */}
          <div className="tire-filter-wrapper">
            <div className="tire-season-tabs">
              <button
                className={`season-tab ${seasonFilter === 'all' ? 'active' : ''}`}
                onClick={() => setSeasonFilter('all')}
              >
                Tous les pneus
              </button>
              <button
                className={`season-tab ${seasonFilter === 'ete' ? 'active' : ''}`}
                onClick={() => setSeasonFilter('ete')}
              >
                ☀️ Été
              </button>
              <button
                className={`season-tab ${seasonFilter === 'hiver' ? 'active' : ''}`}
                onClick={() => setSeasonFilter('hiver')}
              >
                ❄️ Hiver
              </button>
              <button
                className={`season-tab ${seasonFilter === '4saisons' ? 'active' : ''}`}
                onClick={() => setSeasonFilter('4saisons')}
              >
                🌦️ 4 Saisons
              </button>
            </div>

            <div className="tire-size-selectors">
              <div className="size-field">
                <label>Largeur</label>
                <select
                  value={filterDimensions.width}
                  onChange={(e) => setFilterDimensions({ ...filterDimensions, width: e.target.value })}
                >
                  <option value="all">Toutes</option>
                  <option value="195">195</option>
                  <option value="205">205</option>
                  <option value="215">215</option>
                  <option value="225">225</option>
                </select>
              </div>

              <div className="size-field">
                <label>Hauteur</label>
                <select
                  value={filterDimensions.height}
                  onChange={(e) => setFilterDimensions({ ...filterDimensions, height: e.target.value })}
                >
                  <option value="all">Toutes</option>
                  <option value="45">45</option>
                  <option value="55">55</option>
                  <option value="60">60</option>
                  <option value="65">65</option>
                </select>
              </div>

              <div className="size-field">
                <label>Diamètre</label>
                <select
                  value={filterDimensions.diameter}
                  onChange={(e) => setFilterDimensions({ ...filterDimensions, diameter: e.target.value })}
                >
                  <option value="all">Tous</option>
                  <option value="R15">R15</option>
                  <option value="R16">R16</option>
                  <option value="R17">R17</option>
                  <option value="R18">R18</option>
                </select>
              </div>

              <button className="btn-reset-filters" onClick={resetFilters}>
                Réinitialiser
              </button>
            </div>
          </div>

          {/* Grille de pneus */}
          {filteredTires.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              <h3>Aucun pneu ne correspond à ces critères</h3>
              <p style={{ marginTop: '0.5rem' }}>Essayez d'élargir vos filtres ou de cliquer sur "Réinitialiser".</p>
            </div>
          ) : (
            <div className="tires-grid" id="tiresGrid">
              {filteredTires.map((tire) => (
                <div key={tire.id} className="tire-card" style={{ display: 'flex' }}>
                  <div className={`tire-card-badge ${tire.seasonBadgeClass}`}>{tire.seasonLabel}</div>
                  <div className="tire-img-wrap">
                    <img src="/tire_product.png" alt={tire.name} className="tire-img" />
                  </div>
                  <div className="tire-details">
                    <span className="tire-brand">{tire.brand}</span>
                    <h3 className="tire-name">{tire.name}</h3>
                    <div className="tire-size-tag">{tire.sizeTag}</div>
                    <div className="tire-specs">{tire.specs}</div>
                    <div className="tire-price-block">
                      <div className="price-val">
                        {tire.price} € <small>/ pneu</small>
                      </div>
                      <div className="tire-actions">
                        <button
                          className="btn-add-qty"
                          onClick={() => addTires(`${tire.brand} ${tire.name} (${tire.sizeTag})`, tire.price, 2)}
                        >
                          +2 Pneus
                        </button>
                        <button
                          className="btn-add-qty primary"
                          onClick={() => addTires(`${tire.brand} ${tire.name} (${tire.sizeTag})`, tire.price, 4)}
                        >
                          +4 Pneus
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

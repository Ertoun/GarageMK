import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import TireDimensionSearch from '../components/TireDimensionSearch';
import { INITIAL_TIRES_DATA } from '../data/initialData';

export const TIRES_DATA = INITIAL_TIRES_DATA;

export default function TiresPage() {
  const { addTires, filterDimensions, setFilterDimensions, tiresStock } = useCart();
  const [tierFilter, setTierFilter] = useState('all');
  const [seasonFilter, setSeasonFilter] = useState('all');
  const [brandFilter, setBrandFilter] = useState('all');
  const [sortOption, setSortOption] = useState('relevance');

  const currentTires = tiresStock && tiresStock.length > 0 ? tiresStock : INITIAL_TIRES_DATA;

  // Sync internal tier state if filterDimensions changes from search form
  const effectiveTier = filterDimensions.tier && filterDimensions.tier !== 'all' ? filterDimensions.tier : tierFilter;

  // Handle active dimension string
  const hasDimensionFilter =
    (filterDimensions.width && filterDimensions.width !== 'all') ||
    (filterDimensions.height && filterDimensions.height !== 'all') ||
    (filterDimensions.diameter && filterDimensions.diameter !== 'all');

  const filteredTires = currentTires.filter((tire) => {
    // Gamme / Tier filter
    const tierMatch =
      effectiveTier === 'all' || tire.tier === effectiveTier;

    // Season filter
    const seasonMatch =
      (seasonFilter === 'all' || tire.season === seasonFilter) &&
      (!filterDimensions.season || filterDimensions.season === 'all' || tire.season === filterDimensions.season);

    // Dimension filters
    const widthMatch =
      !filterDimensions.width || filterDimensions.width === 'all' || tire.width === filterDimensions.width;

    const heightMatch =
      !filterDimensions.height || filterDimensions.height === 'all' || tire.height === filterDimensions.height;

    const diameterMatch =
      !filterDimensions.diameter ||
      filterDimensions.diameter === 'all' ||
      tire.diameter === filterDimensions.diameter ||
      tire.diameter === `R${filterDimensions.diameter}`;

    const loadMatch =
      !filterDimensions.loadIndex ||
      filterDimensions.loadIndex === 'all' ||
      tire.loadIndex === filterDimensions.loadIndex;

    const speedMatch =
      !filterDimensions.speedIndex ||
      filterDimensions.speedIndex === 'all' ||
      tire.speedIndex === filterDimensions.speedIndex;

    const brandMatch = brandFilter === 'all' || tire.brand === brandFilter;

    return tierMatch && seasonMatch && widthMatch && heightMatch && diameterMatch && loadMatch && speedMatch && brandMatch;
  }).sort((a, b) => {
    if (sortOption === 'price-asc') return a.price - b.price;
    if (sortOption === 'price-desc') return b.price - a.price;
    return 0;
  });

  const resetAllFilters = () => {
    setTierFilter('all');
    setSeasonFilter('all');
    setBrandFilter('all');
    setSortOption('relevance');
    setFilterDimensions({
      width: 'all',
      height: 'all',
      diameter: 'all',
      loadIndex: 'all',
      speedIndex: 'all',
      season: 'all',
      tier: 'all'
    });
  };

  const handleSelectTier = (t) => {
    setTierFilter(t);
    setFilterDimensions((prev) => ({ ...prev, tier: t }));
  };

  const handleSearchScroll = () => {
    const el = document.getElementById('catalogue-results');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* MODULE RECHERCHE PAR DIMENSIONS */}
      <section className="section section-dimension-search">
        <div className="container">
          <TireDimensionSearch onApply={handleSearchScroll} />
        </div>
      </section>

      {/* CATALOGUE DE PNEUS */}
      <section className="section section-dark" id="catalogue-results">
        <div className="container">
          <div className="section-header center">
            <span className="section-tag">Stock Réel Garage MK & Approvisionnement 24h</span>
            <h2>Catalogue de Pneus : Budget, Milieu & Premium</h2>
            <p>
              Sélectionnez vos pneumatiques selon votre budget parmi nos 3 gammes certifiées
              (Montage, équilibrage et valves neufs disponibles sur place).
            </p>
          </div>

          {/* PRÉSENTATION DES 3 GAMMES GARAGE MK */}
          <div className="tiers-presentation-grid">
            <div
              className={`tier-info-card budget ${effectiveTier === 'budget' ? 'active-card' : ''}`}
              onClick={() => handleSelectTier(effectiveTier === 'budget' ? 'all' : 'budget')}
            >
              <div className="tier-card-header">
                <span className="tier-badge-pill budget">💰 Budget Garage MK</span>
                <span className="tier-price-hint">Dès <strong>42 €</strong> / pneu</span>
              </div>
              <div className="tier-brands-logos-row">
                <img src="/brands/tomket.svg" alt="Tomket" className="tier-mini-brand-logo" title="Tomket" />
                <img src="/brands/sailun.svg" alt="Sailun" className="tier-mini-brand-logo" title="Sailun" />
                <img src="/brands/tracmax.svg" alt="Tracmax" className="tier-mini-brand-logo" title="Tracmax" />
                <img src="/brands/westlake.svg" alt="Westlake" className="tier-mini-brand-logo" title="Westlake" />
              </div>
              <p>Le meilleur rapport prix/sécurité garanti. Idéal pour rouler sereinement à petit budget.</p>
            </div>

            <div
              className={`tier-info-card milieu ${effectiveTier === 'milieu' ? 'active-card' : ''}`}
              onClick={() => handleSelectTier(effectiveTier === 'milieu' ? 'all' : 'milieu')}
            >
              <div className="tier-card-header">
                <span className="tier-badge-pill milieu">🔵 Milieu de gamme</span>
                <span className="tier-price-hint">Dès <strong>62 €</strong> / pneu</span>
              </div>
              <div className="tier-brands-logos-row">
                <img src="/brands/hankook.svg" alt="Hankook" className="tier-mini-brand-logo" title="Hankook" />
                <img src="/brands/nexen.svg" alt="Nexen" className="tier-mini-brand-logo" title="Nexen" />
                <img src="/brands/kumho.svg" alt="Kumho" className="tier-mini-brand-logo" title="Kumho" />
                <img src="/brands/falken.svg" alt="Falken" className="tier-mini-brand-logo" title="Falken" />
                <img src="/brands/uniroyal.svg" alt="Uniroyal" className="tier-mini-brand-logo" title="Uniroyal" />
              </div>
              <p>L'équilibre parfait entre longévité, confort acoustique et tenue de route sur sol sec et mouillé.</p>
            </div>

            <div
              className={`tier-info-card premium ${effectiveTier === 'premium' ? 'active-card' : ''}`}
              onClick={() => handleSelectTier(effectiveTier === 'premium' ? 'all' : 'premium')}
            >
              <div className="tier-card-header">
                <span className="tier-badge-pill premium">⚫ Premium</span>
                <span className="tier-price-hint">Dès <strong>84 €</strong> / pneu</span>
              </div>
              <div className="tier-brands-logos-row">
                <img src="/brands/michelin.svg" alt="Michelin" className="tier-mini-brand-logo" title="Michelin" />
                <img src="/brands/continental.svg" alt="Continental" className="tier-mini-brand-logo" title="Continental" />
                <img src="/brands/bridgestone.svg" alt="Bridgestone" className="tier-mini-brand-logo" title="Bridgestone" />
                <img src="/brands/goodyear.svg" alt="Goodyear" className="tier-mini-brand-logo" title="Goodyear" />
                <img src="/brands/pirelli.svg" alt="Pirelli" className="tier-mini-brand-logo" title="Pirelli" />
              </div>
              <p>L'excellence des grands manufacturiers mondiaux : performances ultimes, freinage court et durabilité maximale.</p>
            </div>
          </div>

          {/* Bandeau d'état des filtres */}
          {hasDimensionFilter && (
            <div className="active-dimensions-banner">
              <div className="banner-left">
                <span className="banner-icon">🎯</span>
                <div>
                  <strong>Dimensions actives : </strong>
                  <span className="active-dim-tag">
                    {filterDimensions.width !== 'all' ? filterDimensions.width : '—'}
                    /
                    {filterDimensions.height !== 'all' ? filterDimensions.height : '—'}{' '}
                    {filterDimensions.diameter !== 'all' ? filterDimensions.diameter : '—'}
                    {filterDimensions.loadIndex && filterDimensions.loadIndex !== 'all' ? ` ${filterDimensions.loadIndex}` : ''}
                    {filterDimensions.speedIndex && filterDimensions.speedIndex !== 'all' ? `${filterDimensions.speedIndex}` : ''}
                  </span>
                  <span className="count-tag">({filteredTires.length} pneu(s) trouvé(s))</span>
                </div>
              </div>
              <button className="btn-clear-dimensions" onClick={resetAllFilters}>
                ✕ Réinitialiser et voir tout le catalogue
              </button>
            </div>
          )}

          {/* Filtres Rapides (Gammes, Saisons, Marque, Tri) */}
          <div className="tire-filter-wrapper">
            {/* Filtre par Gamme */}
            <div className="filter-row-group">
              <span className="filter-group-label">Gamme :</span>
              <div className="tire-tier-tabs">
                <button
                  className={`tier-tab ${effectiveTier === 'all' ? 'active' : ''}`}
                  onClick={() => handleSelectTier('all')}
                >
                  Toutes les gammes
                </button>
                <button
                  className={`tier-tab budget-tab ${effectiveTier === 'budget' ? 'active' : ''}`}
                  onClick={() => handleSelectTier('budget')}
                >
                  💰 Budget Garage MK
                </button>
                <button
                  className={`tier-tab milieu-tab ${effectiveTier === 'milieu' ? 'active' : ''}`}
                  onClick={() => handleSelectTier('milieu')}
                >
                  🔵 Milieu de gamme
                </button>
                <button
                  className={`tier-tab premium-tab ${effectiveTier === 'premium' ? 'active' : ''}`}
                  onClick={() => handleSelectTier('premium')}
                >
                  ⚫ Premium
                </button>
              </div>
            </div>

            {/* Filtre par Saison */}
            <div className="filter-row-group">
              <span className="filter-group-label">Saison :</span>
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
            </div>

            {/* Marque et Tri */}
            <div className="tire-secondary-filters">
              <div className="filter-select-item">
                <label>Marque</label>
                <select value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)}>
                  <option value="all">Toutes les marques (14 marques)</option>
                  
                  <optgroup label="💰 Budget Garage MK">
                    <option value="TOMKET">Tomket</option>
                    <option value="SAILUN">Sailun</option>
                    <option value="TRACMAX">Tracmax</option>
                    <option value="WESTLAKE">Westlake</option>
                  </optgroup>

                  <optgroup label="🔵 Milieu de gamme">
                    <option value="HANKOOK">Hankook</option>
                    <option value="NEXEN">Nexen</option>
                    <option value="KUMHO">Kumho</option>
                    <option value="FALKEN">Falken</option>
                    <option value="UNIROYAL">Uniroyal</option>
                  </optgroup>

                  <optgroup label="⚫ Premium">
                    <option value="MICHELIN">Michelin</option>
                    <option value="CONTINENTAL">Continental</option>
                    <option value="BRIDGESTONE">Bridgestone</option>
                    <option value="GOODYEAR">Goodyear</option>
                    <option value="PIRELLI">Pirelli</option>
                  </optgroup>
                </select>
              </div>

              <div className="filter-select-item">
                <label>Trier par</label>
                <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
                  <option value="relevance">Recommandés Garage MK</option>
                  <option value="price-asc">Prix : du - cher au + cher</option>
                  <option value="price-desc">Prix : du + cher au - cher</option>
                </select>
              </div>

              {(effectiveTier !== 'all' || seasonFilter !== 'all' || brandFilter !== 'all' || sortOption !== 'relevance') && (
                <button className="btn-reset-filters" onClick={resetAllFilters}>
                  ↺ Réinitialiser
                </button>
              )}
            </div>
          </div>

          {/* Grille de pneus */}
          {filteredTires.length === 0 ? (
            <div className="no-tires-card">
              <div className="no-tires-icon">🔍</div>
              <h3>Aucun pneu en stock direct pour cette sélection</h3>
              <p>
                Vous recherchez des pneus en{' '}
                <strong>
                  {filterDimensions.width !== 'all' ? `${filterDimensions.width}/` : ''}
                  {filterDimensions.height !== 'all' ? `${filterDimensions.height} ` : ''}
                  {filterDimensions.diameter !== 'all' ? filterDimensions.diameter : 'cette dimension'}
                </strong>{' '}
                {effectiveTier !== 'all' ? `en gamme ${effectiveTier}` : ''} ?
              </p>
              <p className="no-tires-desc">
                Le Garage MK approvisionne <strong>toutes les dimensions et marques sous 24h à 48h</strong> (Tomket, Sailun, Hankook, Michelin, Continental...) au meilleur tarif.
              </p>
              <div className="no-tires-actions">
                <button className="btn-reset-filters" onClick={resetAllFilters}>
                  ↺ Afficher tout le catalogue disponible
                </button>
                <a href="tel:0600000000" className="btn-call-garage">
                  📞 Commander par téléphone (06 00 00 00 00)
                </a>
              </div>
            </div>
          ) : (
            <div className="tires-grid" id="tiresGrid">
              {filteredTires.map((tire) => (
                <div key={tire.id} className="tire-card" style={{ display: 'flex' }}>
                  {/* Badge Gamme en haut à gauche */}
                  <div className={`tire-tier-card-badge ${tire.tierBadgeClass}`}>
                    {tire.tierLabel}
                  </div>

                  {/* Badge Saison en haut à droite */}
                  <div className={`tire-card-badge ${tire.seasonBadgeClass}`}>
                    {tire.seasonLabel}
                  </div>

                  <div className="tire-img-wrap">
                    <img src="/tire_product.png" alt={tire.name} className="tire-img" />
                    
                    {/* Logo de la marque de pneus à côté de la photo */}
                    <div className="tire-brand-logo-badge" title={`Marque certifiée ${tire.brand}`}>
                      <img
                        src={`/brands/${tire.brand.toLowerCase()}.svg`}
                        alt={`Logo ${tire.brand}`}
                        className="brand-logo-img"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="tire-details">
                    <div className="tire-brand-row">
                      <div className="tire-brand-with-logo">
                        <img
                          src={`/brands/${tire.brand.toLowerCase()}.svg`}
                          alt={`Logo ${tire.brand}`}
                          className="brand-inline-logo"
                          loading="lazy"
                        />
                        <span className="tire-brand">{tire.brand}</span>
                      </div>
                      <span className={`tire-mini-tier ${tire.tierBadgeClass}`}>{tire.tier.toUpperCase()}</span>
                    </div>

                    <h3 className="tire-name">{tire.name}</h3>

                    {/* Size badge highlights & Disponibilité */}
                    <div className="tire-size-row">
                      <div className="tire-size-tag">
                        <span className="size-highlight">{tire.sizeTag}</span>
                      </div>
                      <div className="tire-stock-indicator">
                        {tire.stockQty > 4 ? (
                          <span className="stock-pill in-stock">🟢 En stock ({tire.stockQty})</span>
                        ) : tire.stockQty > 0 ? (
                          <span className="stock-pill low-stock">🟠 Stock limité ({tire.stockQty})</span>
                        ) : (
                          <span className="stock-pill out-of-stock">🔵 Sur commande 24h</span>
                        )}
                      </div>
                    </div>

                    <div className="tire-specs">{tire.specs}</div>

                    <div className="tire-price-block">
                      <div className="price-val">
                        {tire.price} € <small>/ pneu</small>
                      </div>
                      <div className="tire-actions">
                        <button
                          className="btn-add-qty"
                          onClick={() => addTires(`${tire.brand} ${tire.name} (${tire.sizeTag})`, tire.price, 2)}
                          title="Ajouter 2 pneus pour le même essieu"
                        >
                          +2 Pneus
                        </button>
                        <button
                          className="btn-add-qty primary"
                          onClick={() => addTires(`${tire.brand} ${tire.name} (${tire.sizeTag})`, tire.price, 4)}
                          title="Ajouter 4 pneus pour train avant et arrière"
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

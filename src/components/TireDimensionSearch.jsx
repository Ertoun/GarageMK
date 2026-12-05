import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const POPULAR_DIMENSIONS = [
  { label: '205/55 R16', width: '205', height: '55', diameter: 'R16', tag: 'Citadine & Berline' },
  { label: '195/65 R15', width: '195', height: '65', diameter: 'R15', tag: 'Standard' },
  { label: '215/55 R17', width: '215', height: '55', diameter: 'R17', tag: 'SUV & Berline' },
  { label: '225/45 R17', width: '225', height: '45', diameter: 'R17', tag: 'Compacte Sport' },
  { label: '225/45 R18', width: '225', height: '45', diameter: 'R18', tag: 'Grand Tourisme' },
  { label: '185/65 R15', width: '185', height: '65', diameter: 'R15', tag: 'Citadine Polyvalente' }
];

export const WIDTH_OPTIONS = ['155', '165', '175', '185', '195', '205', '215', '225', '235', '245', '255', '265', '275'];
export const HEIGHT_OPTIONS = ['35', '40', '45', '50', '55', '60', '65', '70', '75'];
export const DIAMETER_OPTIONS = [
  { value: 'R13', label: '13" (R13)' },
  { value: 'R14', label: '14" (R14)' },
  { value: 'R15', label: '15" (R15)' },
  { value: 'R16', label: '16" (R16)' },
  { value: 'R17', label: '17" (R17)' },
  { value: 'R18', label: '18" (R18)' },
  { value: 'R19', label: '19" (R19)' },
  { value: 'R20', label: '20" (R20)' }
];
export const LOAD_OPTIONS = ['79', '82', '84', '88', '91', '92', '94', '95', '98', '99', '100', '104'];
export const SPEED_OPTIONS = [
  { value: 'T', label: 'T (jusqu\'à 190 km/h)' },
  { value: 'H', label: 'H (jusqu\'à 210 km/h)' },
  { value: 'V', label: 'V (jusqu\'à 240 km/h)' },
  { value: 'W', label: 'W (jusqu\'à 270 km/h)' },
  { value: 'Y', label: 'Y (jusqu\'à 300 km/h)' }
];

export default function TireDimensionSearch({ onApply, defaultExpandedGuide = false }) {
  const { filterDimensions, setFilterDimensions, showToast } = useCart();
  const navigate = useNavigate();

  const [width, setWidth] = useState(filterDimensions.width !== 'all' ? filterDimensions.width : '');
  const [height, setHeight] = useState(filterDimensions.height !== 'all' ? filterDimensions.height : '');
  const [diameter, setDiameter] = useState(filterDimensions.diameter !== 'all' ? filterDimensions.diameter : '');
  const [loadIndex, setLoadIndex] = useState(filterDimensions.loadIndex !== 'all' ? filterDimensions.loadIndex : '');
  const [speedIndex, setSpeedIndex] = useState(filterDimensions.speedIndex !== 'all' ? filterDimensions.speedIndex : '');
  const [season, setSeason] = useState(filterDimensions.season !== 'all' ? filterDimensions.season : 'all');
  const [tier, setTier] = useState(filterDimensions.tier !== 'all' ? filterDimensions.tier : 'all');

  const [showGuide, setShowGuide] = useState(defaultExpandedGuide);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  useEffect(() => {
    if (filterDimensions.width !== 'all') setWidth(filterDimensions.width);
    if (filterDimensions.height !== 'all') setHeight(filterDimensions.height);
    if (filterDimensions.diameter !== 'all') setDiameter(filterDimensions.diameter);
    if (filterDimensions.loadIndex && filterDimensions.loadIndex !== 'all') setLoadIndex(filterDimensions.loadIndex);
    if (filterDimensions.speedIndex && filterDimensions.speedIndex !== 'all') setSpeedIndex(filterDimensions.speedIndex);
    if (filterDimensions.season && filterDimensions.season !== 'all') setSeason(filterDimensions.season);
    if (filterDimensions.tier && filterDimensions.tier !== 'all') setTier(filterDimensions.tier);
  }, [filterDimensions]);

  const isFormValid = Boolean(width && height && diameter);

  const handleApplyPreset = (preset) => {
    setWidth(preset.width);
    setHeight(preset.height);
    setDiameter(preset.diameter);
    setAttemptedSubmit(false);
  };

  const handleSearch = (e) => {
    e?.preventDefault();
    setAttemptedSubmit(true);

    if (!isFormValid) {
      showToast('⚠️ Renseignez au minimum la Largeur, la Hauteur et le Diamètre pour votre jante.');
      return;
    }

    const newFilters = {
      width: width || 'all',
      height: height || 'all',
      diameter: diameter || 'all',
      loadIndex: loadIndex || 'all',
      speedIndex: speedIndex || 'all',
      season: season || 'all',
      tier: tier || 'all'
    };

    setFilterDimensions(newFilters);
    showToast(`🔍 Recherche pour ${width}/${height} ${diameter}`);

    if (onApply) {
      onApply(newFilters);
    } else {
      navigate('/pneus');
    }
  };

  const handleReset = () => {
    setWidth('');
    setHeight('');
    setDiameter('');
    setLoadIndex('');
    setSpeedIndex('');
    setSeason('all');
    setTier('all');
    setAttemptedSubmit(false);
    setFilterDimensions({
      width: 'all',
      height: 'all',
      diameter: 'all',
      loadIndex: 'all',
      speedIndex: 'all',
      season: 'all',
      tier: 'all'
    });
    showToast('Filtres de dimension réinitialisés.');
  };

  return (
    <div className="dimension-box">
      <div className="dimension-box-header">
        <span className="section-tag">Compatibilité 100% garantie avec votre jante</span>
        <h2>Recherche de Pneus par Dimensions</h2>
        <p>
          Renseignez directement les dimensions inscrites sur votre pneu pour garantir un montage
          parfait sur votre jante, sans risque d'erreur lié aux différentes finitions de votre véhicule.
        </p>
      </div>

      {/* Guide visuel explicatif */}
      <div className="tire-guide-card">
        <div className="tire-guide-header" onClick={() => setShowGuide((prev) => !prev)}>
          <div className="tire-guide-title">
            <span className="guide-icon">🛞</span>
            <div>
              <strong>Comment lire les dimensions sur votre pneu ?</strong>
              <span>Voir le schéma explicatif (Largeur, Hauteur, Diamètre...)</span>
            </div>
          </div>
          <button
            type="button"
            className="btn-toggle-guide"
            aria-expanded={showGuide}
            aria-label="Afficher ou masquer l'explication visuelle"
          >
            {showGuide ? 'Masquer l\'explication ▲' : 'Comprendre les dimensions ▼'}
          </button>
        </div>

        {showGuide && (
          <div className="tire-guide-body">
            {/* Visual tire sidewall diagram */}
            <div className="tire-diagram-wrap">
              <div className="tire-sidewall-visual">
                <div className="sidewall-curve-bg"></div>
                <div className="sidewall-tread-label">Bande de roulement</div>

                <div className="sidewall-spec-display">
                  <div className="spec-badge-callout width-callout">
                    <span className="spec-callout-label">1. Largeur</span>
                    <span className="spec-callout-val">{width || '205'}</span>
                    <span className="spec-callout-unit">mm</span>
                  </div>

                  <span className="spec-slash">/</span>

                  <div className="spec-badge-callout height-callout">
                    <span className="spec-callout-label">2. Hauteur</span>
                    <span className="spec-callout-val">{height || '55'}</span>
                    <span className="spec-callout-unit">%</span>
                  </div>

                  <div className="spec-badge-callout type-callout">
                    <span className="spec-callout-label">Structure</span>
                    <span className="spec-callout-val">R</span>
                    <span className="spec-callout-unit">Radial</span>
                  </div>

                  <div className="spec-badge-callout diameter-callout">
                    <span className="spec-callout-label">3. Diamètre</span>
                    <span className="spec-callout-val">{(diameter || 'R16').replace('R', '')}</span>
                    <span className="spec-callout-unit">pouces</span>
                  </div>

                  <div className="spec-badge-callout load-callout">
                    <span className="spec-callout-label">Charge</span>
                    <span className="spec-callout-val">{loadIndex || '91'}</span>
                    <span className="spec-callout-unit">opt.</span>
                  </div>

                  <div className="spec-badge-callout speed-callout">
                    <span className="spec-callout-label">Vitesse</span>
                    <span className="spec-callout-val">{speedIndex || 'V'}</span>
                    <span className="spec-callout-unit">opt.</span>
                  </div>
                </div>

                <div className="sidewall-rim-label">Jante (Roue)</div>
              </div>
            </div>

            {/* Légende détaillée 3 minimum requis + 2 optionnels */}
            <div className="dimension-legend-grid">
              <div className="legend-card required">
                <div className="legend-pill pill-orange">1. Largeur (mm) • Requis</div>
                <h4>Largeur de la semelle</h4>
                <p>Mesure de flanc à flanc en millimètres (ex: <strong>205</strong> mm). Indispensable pour la largeur de la bande de roulement.</p>
              </div>

              <div className="legend-card required">
                <div className="legend-pill pill-cyan">2. Hauteur (%) • Requis</div>
                <h4>Hauteur du flanc (Série)</h4>
                <p>Rapport en pourcentage entre la hauteur du flanc et la largeur (ex: <strong>55</strong> = 55% de 205 mm).</p>
              </div>

              <div className="legend-card required">
                <div className="legend-pill pill-green">3. Diamètre (pouces) • Requis</div>
                <h4>Diamètre de la jante</h4>
                <p>Taille intérieure du pneu en pouces (ex: <strong>16</strong> pour jante 16"). <strong>R</strong> indique une carcasse Radiale standard.</p>
              </div>

              <div className="legend-card optional">
                <div className="legend-pill pill-yellow">Indice de charge • Optionnel</div>
                <h4>Charge maximale</h4>
                <p>Poids maximal supporté par chaque pneu (ex: <strong>91</strong> = 615 kg). Vous pouvez monter un indice égal ou supérieur.</p>
              </div>

              <div className="legend-card optional">
                <div className="legend-pill pill-purple">Indice de vitesse • Optionnel</div>
                <h4>Vitesse maximale</h4>
                <p>Vitesse maximale homologuée (ex: <strong>V</strong> = 240 km/h). Doit être supérieur ou égal à la monte d'origine.</p>
              </div>
            </div>

            <div className="dimension-tip-box">
              <span className="tip-icon">💡</span>
              <div className="tip-text">
                <strong>Où trouver ces indications sur votre véhicule ?</strong>
                <p>
                  1. Gravées directement sur le flanc extérieur de vos pneus actuels.<br />
                  2. Sur l'étiquette constructeur collée dans la feuillure de portière conducteur (avec les pressions).<br />
                  3. À l'intérieur de la trappe à carburant ou dans le carnet d'entretien du véhicule.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Raccourcis dimensions populaires */}
      <div className="popular-presets-row">
        <span className="presets-label">⚡ Tailles fréquentes :</span>
        <div className="presets-list">
          {POPULAR_DIMENSIONS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className={`btn-preset-pill ${width === preset.width && height === preset.height && diameter === preset.diameter ? 'active' : ''}`}
              onClick={() => handleApplyPreset(preset)}
            >
              <strong>{preset.label}</strong>
              <small>{preset.tag}</small>
            </button>
          ))}
        </div>
      </div>

      {/* Formulaire de saisie des dimensions */}
      <form className="dimension-search-form" onSubmit={handleSearch}>
        <div className="dimension-inputs-group">
          {/* 1. Largeur */}
          <div className={`dim-field ${attemptedSubmit && !width ? 'has-error' : ''}`}>
            <label htmlFor="dimWidth">
              <span className="field-num">1</span> Largeur <span className="field-req">*</span>
            </label>
            <div className="select-wrap">
              <select
                id="dimWidth"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                required
              >
                <option value="">Choisir...</option>
                {WIDTH_OPTIONS.map((w) => (
                  <option key={w} value={w}>{w} mm</option>
                ))}
              </select>
            </div>
            {attemptedSubmit && !width && <span className="error-text">Largeur requise</span>}
          </div>

          <div className="dim-separator">/</div>

          {/* 2. Hauteur */}
          <div className={`dim-field ${attemptedSubmit && !height ? 'has-error' : ''}`}>
            <label htmlFor="dimHeight">
              <span className="field-num">2</span> Hauteur <span className="field-req">*</span>
            </label>
            <div className="select-wrap">
              <select
                id="dimHeight"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                required
              >
                <option value="">Choisir...</option>
                {HEIGHT_OPTIONS.map((h) => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
            </div>
            {attemptedSubmit && !height && <span className="error-text">Hauteur requise</span>}
          </div>

          <div className="dim-separator">R</div>

          {/* 3. Diamètre */}
          <div className={`dim-field ${attemptedSubmit && !diameter ? 'has-error' : ''}`}>
            <label htmlFor="dimDiameter">
              <span className="field-num">3</span> Diamètre <span className="field-req">*</span>
            </label>
            <div className="select-wrap">
              <select
                id="dimDiameter"
                value={diameter}
                onChange={(e) => setDiameter(e.target.value)}
                required
              >
                <option value="">Choisir...</option>
                {DIAMETER_OPTIONS.map((d) => (
                  <option key={d.value} value={d.value}>{d.label}</option>
                ))}
              </select>
            </div>
            {attemptedSubmit && !diameter && <span className="error-text">Diamètre requis</span>}
          </div>

          {/* 4. Indice de charge (Optionnel) */}
          <div className="dim-field optional-field">
            <label htmlFor="dimLoad">
              Charge <small>(Opt.)</small>
            </label>
            <div className="select-wrap">
              <select
                id="dimLoad"
                value={loadIndex}
                onChange={(e) => setLoadIndex(e.target.value)}
              >
                <option value="">Toutes</option>
                {LOAD_OPTIONS.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
          </div>

          {/* 5. Indice de vitesse (Optionnel) */}
          <div className="dim-field optional-field">
            <label htmlFor="dimSpeed">
              Vitesse <small>(Opt.)</small>
            </label>
            <div className="select-wrap">
              <select
                id="dimSpeed"
                value={speedIndex}
                onChange={(e) => setSpeedIndex(e.target.value)}
              >
                <option value="">Tous</option>
                {SPEED_OPTIONS.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* 6. Saison (Optionnel) */}
          <div className="dim-field optional-field season-field">
            <label htmlFor="dimSeason">
              Saison <small>(Opt.)</small>
            </label>
            <div className="select-wrap">
              <select
                id="dimSeason"
                value={season}
                onChange={(e) => setSeason(e.target.value)}
              >
                <option value="all">Toutes saisons</option>
                <option value="ete">☀️ Été</option>
                <option value="hiver">❄️ Hiver</option>
                <option value="4saisons">🌦️ 4 Saisons</option>
              </select>
            </div>
          </div>

          {/* 7. Gamme (Optionnel) */}
          <div className="dim-field optional-field tier-field">
            <label htmlFor="dimTier">
              Gamme <small>(Opt.)</small>
            </label>
            <div className="select-wrap">
              <select
                id="dimTier"
                value={tier}
                onChange={(e) => setTier(e.target.value)}
              >
                <option value="all">Toutes gammes</option>
                <option value="budget">💰 Budget Garage MK</option>
                <option value="milieu">🔵 Milieu de gamme</option>
                <option value="premium">⚫ Premium</option>
              </select>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="dimension-actions-bar">
          <div className="current-dimension-preview">
            <span>Dimensions sélectionnées :</span>
            <strong>
              {width ? `${width}/` : '—/'}
              {height ? `${height} ` : '— '}
              {diameter ? diameter : '—'}
              {loadIndex ? ` ${loadIndex}` : ''}
              {speedIndex ? `${speedIndex}` : ''}
            </strong>
            {isFormValid ? (
              <span className="valid-pill">✓ Prêt pour votre jante</span>
            ) : (
              <span className="notice-pill">Min. 3 critères requis</span>
            )}
          </div>

          <div className="btn-actions-group">
            {(width || height || diameter || loadIndex || speedIndex || season !== 'all') && (
              <button
                type="button"
                className="btn-reset-dimension"
                onClick={handleReset}
              >
                ↺ Effacer
              </button>
            )}

            <button type="submit" className="btn-search-tires">
              🔍 Trouver mes Pneus →
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

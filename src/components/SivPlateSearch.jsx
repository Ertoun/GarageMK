import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const SIV_SIMULATED_DB = {
  'AA-123-BB': { car: 'Peugeot 308 II (2020) — 1.2 PureTech 130ch', width: '205', height: '55', diameter: 'R16', tag: '205/55 R16 91V' },
  'AB-987-CD': { car: 'Renault Clio V (2021) — 1.0 TCe 90ch', width: '195', height: '65', diameter: 'R15', tag: '195/65 R15 91H' },
  'FK-456-GT': { car: 'Volkswagen Golf VIII (2022) — 2.0 TDI 150ch', width: '225', height: '45', diameter: 'R18', tag: '225/45 R18 95Y' },
  'MK-789-FR': { car: 'Citroën C4 III (2023) — 1.5 BlueHDi 110ch', width: '215', height: '55', diameter: 'R17', tag: '215/55 R17 94W' }
};

export default function SivPlateSearch({ onApply }) {
  const { setSelectedPlate, setFilterDimensions, showToast } = useCart();
  const [plate, setPlate] = useState('AA-123-BB');
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e?.preventDefault();
    const cleanPlate = plate.trim().toUpperCase();
    if (!cleanPlate || cleanPlate.length < 5) {
      showToast('⚠️ Veuillez saisir une immatriculation valide (ex: AA-123-BB)');
      return;
    }

    setSelectedPlate(cleanPlate);

    const match = SIV_SIMULATED_DB[cleanPlate] || {
      car: `Véhicule Immatriculé (${cleanPlate}) — Berline / SUV`,
      width: '205',
      height: '55',
      diameter: 'R16',
      tag: '205/55 R16 91V'
    };

    setResult(match);
  };

  const handleApply = () => {
    if (!result) return;
    setFilterDimensions({
      width: result.width,
      height: result.height,
      diameter: result.diameter
    });
    if (onApply) {
      onApply(result);
    } else {
      navigate('/pneus');
    }
  };

  return (
    <div className="plate-box">
      <div className="plate-box-header">
        <span className="section-tag">Trouvez la bonne taille instantanément</span>
        <h2>Recherche de Pneus par Plaque d'Immatriculation</h2>
        <p>Entrez votre plaque (ex: AA-123-BB) pour identifier votre véhicule et filtrer directement les dimensions homologuées.</p>
      </div>

      <form className="plate-search-form" onSubmit={handleSearch}>
        <div className="siv-plate-input-wrap">
          <div className="siv-flag-blue">
            <span className="siv-eu">F</span>
          </div>
          <input
            type="text"
            id="sivPlateInput"
            value={plate}
            onChange={(e) => setPlate(e.target.value.toUpperCase())}
            placeholder="AA-123-BB"
            maxLength={9}
            style={{ textTransform: 'uppercase' }}
          />
          <div className="siv-flag-blue right">
            <span className="siv-reg">45</span>
          </div>
        </div>
        <button type="submit" className="btn-siv-search">
          Vérifier mon véhicule →
        </button>
      </form>

      {result && (
        <div className="siv-result-card" style={{ display: 'flex' }}>
          <div className="siv-result-icon">🚗</div>
          <div className="siv-result-info">
            <h4>{result.car}</h4>
            <p>Dimensions homologuées détectées : <strong>{result.tag}</strong></p>
          </div>
          <button className="btn-siv-apply" onClick={handleApply}>
            Filtrer le catalogue avec cette taille ✨
          </button>
        </div>
      )}
    </div>
  );
}

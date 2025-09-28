import React, { useState, useEffect } from 'react';
import { getPets } from '../services/petService.ts';
import { Pet } from '../types';
import PetCard from '../components/PetCard.tsx';

const Home: React.FC = () => {
  const [pets, setPets] = useState<Pet[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');

  useEffect(() => {
    const allPets = getPets();
    setPets(allPets);
  }, []);

  const filteredPets = pets.filter(pet => {
    const matchesSearch = pet.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !filterType || pet.type === filterType;
    return matchesSearch && matchesType;
  });

  const petTypes = Array.from(new Set(pets.map(pet => pet.type)));

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1rem' }}>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <div>
          <input
            type="text"
            placeholder="Поиск по кличке..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: '0.75rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              minWidth: '200px'
            }}
          />
        </div>
        <div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            style={{
              padding: '0.75rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              minWidth: '200px'
            }}
          >
            <option value="">Все виды</option>
            {petTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '1.5rem'
      }}>
        {filteredPets.map(pet => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>

      {filteredPets.length === 0 && (
        <div style={{ textAlign: 'center', fontSize: '1.2rem', color: '#666', marginTop: '2rem' }}>
          Питомцы не найдены
        </div>
      )}
    </div>
  );
};

export default Home;
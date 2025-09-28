import React from 'react';
import { Pet } from '../types';

interface PetCardProps {
  pet: Pet;
}

const PetCard: React.FC<PetCardProps> = ({ pet }) => {
  return (
    <div style={{
      background: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      overflow: 'hidden',
      transition: 'transform 0.2s'
    }}>
      <div style={{ width: '100%', height: '200px', overflow: 'hidden' }}>
        <img 
          src={pet.photoUrl || '/default-pet.jpg'} 
          alt={pet.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div style={{ padding: '1rem' }}>
        <h3 style={{ margin: '0 0 0.5rem 0', color: '#333' }}>{pet.name}</h3>
        <p style={{ margin: '0.25rem 0', color: '#666' }}><strong>Вид:</strong> {pet.type}</p>
        <p style={{ margin: '0.25rem 0', color: '#666' }}><strong>Порода:</strong> {pet.breed}</p>
        <p style={{ margin: '0.25rem 0', color: '#666' }}>
          <strong>Дата пропажи:</strong> {new Date(pet.dateLost).toLocaleDateString()}
        </p>
        <p style={{ margin: '0.5rem 0', fontStyle: 'italic', color: '#888' }}>{pet.description}</p>
        <p style={{ margin: '0.25rem 0', color: '#666' }}><strong>Контакты:</strong> {pet.contact}</p>
      </div>
    </div>
  );
};

export default PetCard;
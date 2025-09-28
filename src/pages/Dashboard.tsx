import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.tsx';
import { getPetsByUserId, deletePet } from '../services/petService.ts';
import { Pet } from '../types';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [userPets, setUserPets] = useState<Pet[]>([]);

  useEffect(() => {
    if (user) {
      const pets = getPetsByUserId(user.id);
      setUserPets(pets);
    }
  }, [user]);

  const handleDelete = (petId: number) => {
    if (window.confirm('Вы уверены, что хотите удалить этого питомца?')) {
      deletePet(petId);
      setUserPets(userPets.filter(pet => pet.id !== petId));
    }
  };

  if (!user) {
    return <div>Загрузка...</div>;
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Личный кабинет</h1>
        <Link to="/add-pet" style={{
          backgroundColor: '#28a745',
          color: 'white',
          padding: '0.75rem 1.5rem',
          textDecoration: 'none',
          borderRadius: '4px'
        }}>
          Добавить питомца
        </Link>
      </div>

      <div style={{
        background: 'white',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '2rem'
      }}>
        <h2>Информация о пользователе</h2>
        <p><strong>Имя:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>

      <div>
        <h2>Мои питомцы ({userPets.length})</h2>
        
        {userPets.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', background: 'white', borderRadius: '8px' }}>
            <p>У вас пока нет добавленных питомцев</p>
            <Link to="/add-pet" style={{ color: '#007bff' }}>
              Добавить первого питомца
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {userPets.map(pet => (
              <div key={pet.id} style={{
                display: 'flex',
                background: 'white',
                padding: '1rem',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                gap: '1rem',
                alignItems: 'center'
              }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '4px', overflow: 'hidden' }}>
                  <img 
                    src={pet.photoUrl || '/default-pet.jpg'} 
                    alt={pet.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 0.5rem 0' }}>{pet.name}</h3>
                  <p style={{ margin: '0.25rem 0' }}><strong>Вид:</strong> {pet.type}</p>
                  <p style={{ margin: '0.25rem 0' }}><strong>Дата пропажи:</strong> {new Date(pet.dateLost).toLocaleDateString()}</p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <Link to={`/edit-pet/${pet.id}`} style={{
                    backgroundColor: '#ffc107',
                    color: '#212529',
                    padding: '0.5rem 1rem',
                    textDecoration: 'none',
                    borderRadius: '4px'
                  }}>
                    Редактировать
                  </Link>
                  <button 
                    onClick={() => handleDelete(pet.id)}
                    style={{
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
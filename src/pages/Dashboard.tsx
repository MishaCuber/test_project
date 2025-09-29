import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.tsx';
import { getPetsByUserId, deletePet } from '../services/petService.ts';
import { Pet } from '../types';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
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

  const handleLogout = () => {
    logout();
  };

  if (!user) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '50vh' 
      }}>
        <div>Загрузка...</div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h1 style={{ margin: 0, color: '#333' }}>Личный кабинет</h1>
          <p style={{ margin: '0.5rem 0 0 0', color: '#666' }}>
            Управление вашими объявлениями о пропавших питомцах
          </p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/add-pet" style={{
            backgroundColor: '#28a745',
            color: 'white',
            padding: '0.75rem 1.5rem',
            textDecoration: 'none',
            borderRadius: '4px',
            fontWeight: '500'
          }}>
            ➕ Добавить питомца
          </Link>
          <button 
            onClick={handleLogout}
            style={{
              backgroundColor: '#6c757d',
              color: 'white',
              padding: '0.75rem 1.5rem',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            🚪 Выйти
          </button>
        </div>
      </div>

      {/* Информация о пользователе */}
      <div style={{
        background: 'white',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '2rem'
      }}>
        <h2 style={{ marginTop: 0, color: '#333' }}>📋 Информация о пользователе</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          <div>
            <strong>👤 Имя:</strong> {user.name}
          </div>
          <div>
            <strong>📧 Email:</strong> {user.email}
          </div>
          <div>
            <strong>📊 Всего объявлений:</strong> {userPets.length}
          </div>
        </div>
      </div>

      {/* Список питомцев */}
      <div>
        <h2 style={{ color: '#333' }}>
          🐾 Мои питомцы ({userPets.length})
        </h2>
        
        {userPets.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '3rem', 
            background: 'white', 
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🐕</div>
            <h3 style={{ color: '#666', marginBottom: '1rem' }}>У вас пока нет добавленных питомцев</h3>
            <p style={{ color: '#888', marginBottom: '2rem' }}>
              Создайте первое объявление о пропавшем питомце
            </p>
            <Link to="/add-pet" style={{
              backgroundColor: '#007bff',
              color: 'white',
              padding: '0.75rem 1.5rem',
              textDecoration: 'none',
              borderRadius: '4px',
              fontWeight: '500'
            }}>
              Создать первое объявление
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {userPets.map(pet => (
              <div key={pet.id} style={{
                display: 'flex',
                background: 'white',
                padding: '1.5rem',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                gap: '1.5rem',
                alignItems: 'center',
                transition: 'transform 0.2s, box-shadow 0.2s'
              }} className="pet-item">
                <div style={{ 
                  width: '100px', 
                  height: '100px', 
                  borderRadius: '8px', 
                  overflow: 'hidden',
                  flexShrink: 0
                }}>
                  <img 
                    src={pet.photoUrl || '/default-pet.jpg'} 
                    alt={pet.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 0.5rem 0', color: '#333' }}>{pet.name}</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.5rem' }}>
                    <div style={{ color: '#666' }}><strong>Вид:</strong> {pet.type}</div>
                    <div style={{ color: '#666' }}><strong>Порода:</strong> {pet.breed}</div>
                    <div style={{ color: '#666' }}>
                      <strong>Дата пропажи:</strong> {new Date(pet.dateLost).toLocaleDateString('ru-RU')}
                    </div>
                    <div style={{ color: '#666' }}><strong>Контакты:</strong> {pet.contact}</div>
                  </div>
                  <p style={{ 
                    margin: '0.5rem 0 0 0', 
                    color: '#888', 
                    fontStyle: 'italic',
                    fontSize: '0.9rem'
                  }}>
                    {pet.description.length > 100 
                      ? `${pet.description.substring(0, 100)}...` 
                      : pet.description
                    }
                  </p>
                </div>
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column',
                  gap: '0.5rem',
                  flexShrink: 0
                }}>
                  <Link to={`/edit-pet/${pet.id}`} style={{
                    backgroundColor: '#ffc107',
                    color: '#212529',
                    padding: '0.5rem 1rem',
                    textDecoration: 'none',
                    borderRadius: '4px',
                    textAlign: 'center',
                    fontWeight: '500'
                  }}>
                    ✏️ Редактировать
                  </Link>
                  <button 
                    onClick={() => handleDelete(pet.id)}
                    style={{
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontWeight: '500'
                    }}
                  >
                    🗑️ Удалить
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
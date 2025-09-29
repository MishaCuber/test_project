import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.tsx';
import { getPets, addPet, updatePet } from '../services/petService.ts';
import { Pet } from '../types';

const PetForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    type: '',
    breed: '',
    photoUrl: '',
    description: '',
    contact: '',
    dateLost: ''
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (isEdit && user) {
      const pets = getPets();
      const pet = pets.find(p => p.id === parseInt(id!));
      if (pet && pet.userId === user.id) {
        setFormData({
          name: pet.name,
          type: pet.type,
          breed: pet.breed,
          photoUrl: pet.photoUrl,
          description: pet.description,
          contact: pet.contact,
          dateLost: pet.dateLost
        });
      } else {
        navigate('/dashboard');
      }
    }
  }, [id, isEdit, user, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Очищаем ошибку при изменении поля
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    // Сбрасываем ошибку изображения при изменении URL
    if (name === 'photoUrl') {
      setImageError(false);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) newErrors.name = 'Введите кличку питомца';
    if (!formData.type.trim()) newErrors.type = 'Введите вид животного';
    if (!formData.breed.trim()) newErrors.breed = 'Введите породу';
    if (!formData.contact.trim()) newErrors.contact = 'Введите контактные данные';
    if (!formData.dateLost) newErrors.dateLost = 'Укажите дату пропажи';
    if (!formData.description.trim()) newErrors.description = 'Введите описание';

    // Валидация даты (не может быть в будущем)
    if (formData.dateLost) {
      const selectedDate = new Date(formData.dateLost);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate > today) {
        newErrors.dateLost = 'Дата пропажи не может быть в будущем';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const handleImageLoad = () => {
    setImageError(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || !user) return;

    const petData = {
      ...formData,
      userId: user.id
    };

    if (isEdit) {
      updatePet({ ...petData, id: parseInt(id!) } as Pet);
    } else {
      addPet(petData);
    }
    navigate('/dashboard');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
      <h2>{isEdit ? 'Редактировать питомца' : 'Добавить питомца'}</h2>
      
      {/* Preview фото */}
      {formData.photoUrl && (
        <div style={{ 
          marginBottom: '2rem', 
          textAlign: 'center',
          padding: '1rem',
          background: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <h4>Preview фото:</h4>
          <div style={{ 
            width: '200px', 
            height: '200px', 
            margin: '0 auto',
            border: imageError ? '2px dashed #dc3545' : '2px dashed #dee2e6',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden'
          }}>
            {imageError ? (
              <div style={{ color: '#dc3545', textAlign: 'center' }}>
                <div>❌</div>
                <div style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
                  Не удалось загрузить изображение
                </div>
              </div>
            ) : (
              <img 
                src={formData.photoUrl} 
                alt="Preview" 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover' 
                }}
                onError={handleImageError}
                onLoad={handleImageLoad}
              />
            )}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} style={{
        background: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Кличка *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{ 
              width: '100%', 
              padding: '0.75rem', 
              border: errors.name ? '1px solid #dc3545' : '1px solid #ddd',
              borderRadius: '4px' 
            }}
            placeholder="Введите кличку питомца"
          />
          {errors.name && (
            <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {errors.name}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Вид *
          </label>
          <input
            type="text"
            name="type"
            value={formData.type}
            onChange={handleChange}
            style={{ 
              width: '100%', 
              padding: '0.75rem', 
              border: errors.type ? '1px solid #dc3545' : '1px solid #ddd',
              borderRadius: '4px' 
            }}
            placeholder="Например: Кот, Собака, Попугай"
          />
          {errors.type && (
            <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {errors.type}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Порода *
          </label>
          <input
            type="text"
            name="breed"
            value={formData.breed}
            onChange={handleChange}
            style={{ 
              width: '100%', 
              padding: '0.75rem', 
              border: errors.breed ? '1px solid #dc3545' : '1px solid #ddd',
              borderRadius: '4px' 
            }}
            placeholder="Введите породу"
          />
          {errors.breed && (
            <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {errors.breed}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Фото (URL)
          </label>
          <input
            type="text"
            name="photoUrl"
            value={formData.photoUrl}
            onChange={handleChange}
            style={{ 
              width: '100%', 
              padding: '0.75rem', 
              border: '1px solid #ddd',
              borderRadius: '4px' 
            }}
            placeholder="https://example.com/photo.jpg"
          />
          <div style={{ color: '#6c757d', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Введите URL изображения для preview
          </div>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Дата пропажи *
          </label>
          <input
            type="date"
            name="dateLost"
            value={formData.dateLost}
            onChange={handleChange}
            style={{ 
              width: '100%', 
              padding: '0.75rem', 
              border: errors.dateLost ? '1px solid #dc3545' : '1px solid #ddd',
              borderRadius: '4px' 
            }}
          />
          {errors.dateLost && (
            <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {errors.dateLost}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Контакты *
          </label>
          <input
            type="text"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            style={{ 
              width: '100%', 
              padding: '0.75rem', 
              border: errors.contact ? '1px solid #dc3545' : '1px solid #ddd',
              borderRadius: '4px' 
            }}
            placeholder="Телефон или email для связи"
          />
          {errors.contact && (
            <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {errors.contact}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Описание *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={4}
            style={{ 
              width: '100%', 
              padding: '0.75rem', 
              border: errors.description ? '1px solid #dc3545' : '1px solid #ddd',
              borderRadius: '4px' 
            }}
            placeholder="Опишите питомца, где и когда пропал, особые приметы..."
          />
          {errors.description && (
            <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {errors.description}
            </div>
          )}
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          justifyContent: 'flex-end', 
          marginTop: '2rem' 
        }}>
          <button 
            type="button" 
            onClick={() => navigate('/dashboard')}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Отмена
          </button>
          <button 
            type="submit"
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {isEdit ? 'Сохранить изменения' : 'Добавить питомца'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PetForm;
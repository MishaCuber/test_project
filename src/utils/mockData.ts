import { User, Pet } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'user@mail.com',
    password: '123456',
    name: 'Иван Иванов'
  },
  {
    id: '2',
    email: 'test@test.com',
    password: '123456',
    name: 'Мария Петрова'
  }
];

export const mockPets: Pet[] = [
  {
    id: 1,
    userId: '1',
    name: 'Барсик',
    type: 'Кот',
    breed: 'Сиамский',
    photoUrl: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=300',
    description: 'Потерялся в районе центрального парка. Очень ласковый, отзывается на кличку.',
    contact: '+7 (900) 123-45-67',
    dateLost: '2024-01-15'
  },
  {
    id: 2,
    userId: '1',
    name: 'Шарик',
    type: 'Собака',
    breed: 'Лабрадор',
    photoUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300',
    description: 'Пропал near ТЦ "Мега". На ошейнике есть адресник с телефоном.',
    contact: 'owner@mail.com',
    dateLost: '2024-01-10'
  },
  {
    id: 3,
    userId: '2',
    name: 'Мурка',
    type: 'Кот',
    breed: 'Дворовая',
    photoUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300',
    description: 'Трехцветная кошка, пропала из частного дома.',
    contact: '+7 (900) 765-43-21',
    dateLost: '2024-01-12'
  }
];
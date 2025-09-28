import { mockUsers, mockPets } from './mockData.ts';

export const initializeApp = () => {
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify(mockUsers));
  }

  if (!localStorage.getItem('pets')) {
    localStorage.setItem('pets', JSON.stringify(mockPets));
  }

  const currentUser = localStorage.getItem('currentUser');
  if (currentUser) {
    try {
      JSON.parse(currentUser);
    } catch {
      localStorage.removeItem('currentUser');
    }
  }
};
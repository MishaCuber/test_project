import { Pet } from '../types';

export const getPets = (): Pet[] => {
  return JSON.parse(localStorage.getItem('pets') || '[]');
};

export const getPetsByUserId = (userId: string): Pet[] => {
  const pets = getPets();
  return pets.filter(pet => pet.userId === userId);
};

export const addPet = (pet: Omit<Pet, 'id'>): void => {
  const pets = getPets();
  const newPet = { ...pet, id: Date.now() };
  localStorage.setItem('pets', JSON.stringify([...pets, newPet]));
};

export const updatePet = (updatedPet: Pet): void => {
  const pets = getPets();
  const index = pets.findIndex(pet => pet.id === updatedPet.id);
  if (index !== -1) {
    pets[index] = updatedPet;
    localStorage.setItem('pets', JSON.stringify(pets));
  }
};

export const deletePet = (petId: number): void => {
  const pets = getPets();
  const filteredPets = pets.filter(pet => pet.id !== petId);
  localStorage.setItem('pets', JSON.stringify(filteredPets));
};
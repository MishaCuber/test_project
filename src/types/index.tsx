export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
}

export interface Pet {
  id: number;
  userId: string;
  name: string;
  type: string;
  breed: string;
  photoUrl: string;
  description: string;
  dateLost: string;
  contact: string;
}
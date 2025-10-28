import React from 'react';

interface UserProps {
    name: string;
    age: number;
    email: string;
    isActive: boolean;
    }

export const user: (UserProps) = {
  name: "John Doe",
  age: 25,
  email: "johndoe@example.com",
  isActive: true,
};

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UsersContextType } from '../types';

const UsersContext = createContext<UsersContextType | null>(null);

export const useUsers = (): UsersContextType => {
  const context = useContext(UsersContext);
  if (!context) {
    throw new Error('useUsers must be used within UsersProvider');
  }
  return context;
};

const initialUsers: User[] = [
  {
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
    phone: '555-0101',
    address: '123 Main St, City, State 12345',
    department: 'IT',
    joinDate: '2024-01-15'
  },
  {
    id: 2,
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'user@example.com',
    password: 'user123',
    role: 'user',
    phone: '555-0102',
    address: '456 Oak Ave, City, State 12346',
    department: 'Marketing',
    joinDate: '2024-02-20'
  },
  {
    id: 3,
    firstName: 'Bob',
    lastName: 'Johnson',
    email: 'bob@example.com',
    password: 'bob123',
    role: 'user',
    phone: '555-0103',
    address: '789 Pine Rd, City, State 12347',
    department: 'Sales',
    joinDate: '2024-03-10'
  },
  {
    id: 4,
    firstName: 'Alice',
    lastName: 'Williams',
    email: 'alice@example.com',
    password: 'alice123',
    role: 'admin',
    phone: '555-0104',
    address: '321 Elm St, City, State 12348',
    department: 'HR',
    joinDate: '2024-01-05'
  }
];

interface UsersProviderProps {
  children: ReactNode;
}

export const UsersProvider = ({ children }: UsersProviderProps) => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const storedUsers = localStorage.getItem('users');
    if (!storedUsers) {
      localStorage.setItem('users', JSON.stringify(initialUsers));
      setUsers(initialUsers);
    } else {
      setUsers(JSON.parse(storedUsers) as User[]);
    }
  }, []);

  const addUser = (user: Omit<User, 'id'>): User => {
    const newUser: User = {
      ...user,
      id: Math.max(...users.map(u => u.id), 0) + 1,
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    return newUser;
  };

  const updateUser = (id: number, updatedData: Partial<User>): void => {
    const updatedUsers = users.map(user =>
      user.id === id ? { ...user, ...updatedData } : user
    );
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };

  const deleteUser = (id: number): void => {
    const updatedUsers = users.filter(user => user.id !== id);
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };

  const getUserById = (id: number): User | undefined => {
    return users.find(user => user.id === id);
  };

  const value: UsersContextType = {
    users,
    addUser,
    updateUser,
    deleteUser,
    getUserById,
  };

  return <UsersContext.Provider value={value}>{children}</UsersContext.Provider>;
};

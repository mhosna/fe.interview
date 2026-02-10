export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  phone: string;
  address: string;
  department: string;
  joinDate: string;
}

export interface AuthContextType {
  currentUser: User | null;
  login: (email: string, password: string) => LoginResult;
  logout: () => void;
  loading: boolean;
  isAdmin: boolean;
}

export interface LoginResult {
  success: boolean;
  error?: string;
}

export interface UsersContextType {
  users: User[];
  addUser: (user: Omit<User, 'id'>) => User;
  updateUser: (id: number, updatedData: Partial<User>) => void;
  deleteUser: (id: number) => void;
  getUserById: (id: number) => User | undefined;
}

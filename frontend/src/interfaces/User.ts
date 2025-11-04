
export interface User {
  id: number;
  email: string;
  username: string;
  online: boolean;
}

export interface LoginResponse {
  status: {
    code: number;
    message: string;
  };
  data: {
    user: User;
    token: string;
  };
}

export interface RefreshResponse {
  status: {
    code: number;
    message: string;
  };
  data: {
    token: string;
  };
}

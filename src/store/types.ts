export interface User {
    _id: string;
    name: string;
    email: string;
    mobile: string;
    role: string;
    organisations: string[];
    practices?: any[];
    status: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface RootState {
    token: string;
    user: User | null;
}

export interface LoginAction {
    type: 'LOGIN';
    payload: {
        token: string;
        user: User;
    };
    [key: string]: any;
}

export interface LogoutAction {
    type: 'LOGOUT';
    [key: string]: any;
}

export type AuthAction = LoginAction | LogoutAction;
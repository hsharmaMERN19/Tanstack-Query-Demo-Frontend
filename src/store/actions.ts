import { User, LoginAction, LogoutAction } from './types';

export const actions = {
    login: (token: string, user: User): LoginAction => ({
        type: 'LOGIN',
        payload: {
            token,
            user
        }
    }),
    logout: (): LogoutAction => ({
        type: 'LOGOUT'
    })
};
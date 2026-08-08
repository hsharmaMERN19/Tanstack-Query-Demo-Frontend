import { RootState } from './types';

const initialState: RootState = {
    token: '',
    user: null
};

export type { RootState };

function rootReducer(state: RootState = initialState, action: any): RootState {
    switch (action.type) {
        case 'LOGIN':
            return {
                ...state,
                token: action.payload.token,
                user: action.payload.user
            };
        case 'LOGOUT':
            return {
                ...state,
                token: '',
                user: null
            };
        default:
            return state;
    }
}

export default rootReducer;
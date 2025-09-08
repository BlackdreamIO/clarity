import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface INavbarState {
    openNavbar: boolean;
}

const initialState : INavbarState = {
    openNavbar : false,
};

const navbarSlice = createSlice({
    name: 'navbarSlice',
    initialState,
    reducers: {
        toggleNavbar: (state) => {
            state.openNavbar =! state.openNavbar;
        },

        openNavbar: (state) => {
            state.openNavbar = true;
        },
        closeNavbar: (state) => {
            state.openNavbar = false;
        }
    }
});

export const { closeNavbar, openNavbar, toggleNavbar } = navbarSlice.actions;
export default navbarSlice.reducer;

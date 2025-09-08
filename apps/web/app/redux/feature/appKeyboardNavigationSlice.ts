import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface IKeyboardNavigationState {
    isKeyboardNavigationEnabled: boolean;
    isAllowedForConfirmation : boolean;
}

const initialState : IKeyboardNavigationState = {
    isKeyboardNavigationEnabled : false,
    isAllowedForConfirmation : true
};

const appKeyboardNavigationSlice = createSlice({
    name: 'navbarSlice',
    initialState,
    reducers: {
        toggleKeyboardNavigation: (state) => {
            state.isKeyboardNavigationEnabled =! state.isKeyboardNavigationEnabled;
        },

        enableKeyboardNavigation: (state) => {
            state.isKeyboardNavigationEnabled = true;
        },
        disableKeyboardNavigation: (state) => {
            state.isKeyboardNavigationEnabled = false;
        },
        rejectRequestToConfirmation: (state) => {
            state.isAllowedForConfirmation = false;
        },
        allowRequestToConfirmation: (state) => {
            state.isAllowedForConfirmation = true;
        }
    }
});

export const { disableKeyboardNavigation, enableKeyboardNavigation, toggleKeyboardNavigation, allowRequestToConfirmation, rejectRequestToConfirmation } = appKeyboardNavigationSlice.actions;
export default appKeyboardNavigationSlice.reducer;

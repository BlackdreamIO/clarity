import { persistReducer } from 'redux-persist';
import { combineReducers } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage';

import navbarSlice from "./feature/appNavbarSlice";
import appKeyboardNavigationSlice from "./feature/appKeyboardNavigationSlice";

const persistConfig = {
    key: 'root',
    version: 1,
    storage,
    blacklist: [], // Do not persist these slices
};

const combinedReducers = combineReducers({
    navbarSlice : navbarSlice,
    keyboardNavigationSlice : appKeyboardNavigationSlice
});

export const persistedReducer = persistReducer(persistConfig, combinedReducers);

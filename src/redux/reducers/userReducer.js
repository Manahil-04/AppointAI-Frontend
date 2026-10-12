import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // A token in storage means "try to resume this session" — the actual user
  // profile is never trusted from storage, it's always re-fetched from the
  // backend (see fetchCurrentUser in userAction.js) so stale/cached data can
  // never silently drift from what the server actually has.
  isAuthenticated: !!localStorage.getItem('accessToken'),
  token: localStorage.getItem('accessToken'),
  user: null,
};

const userReducer = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loginAsync: (state, action) => {
      state.isAuthenticated = true;
      state.token = action.payload.accessToken;
      state.user = action.payload.data;
      localStorage.setItem('accessToken', action.payload.accessToken);
    },

    logoutAsync: (state) => {
      state.isAuthenticated = false;
      state.token = null;
      state.user = null;
      localStorage.removeItem('accessToken');
    },

    UpdateUserData: (state, action) => {
      state.user = action.payload;
    },
  },
});

export const { loginAsync, logoutAsync, UpdateUserData } = userReducer.actions;
export default userReducer.reducer;

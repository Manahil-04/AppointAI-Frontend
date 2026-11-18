import { apiGet, apiPost } from '../../config/axiosIntance';
import { loginAsync, logoutAsync, UpdateUserData } from '../reducers/userReducer';

export const login = (credentials) => async (dispatch) => {
  const result = await apiPost('/auth/login', credentials);
  if (!result?.success) {
    throw new Error(result?.message || 'Login failed. Please check your credentials.');
  }
  dispatch(loginAsync(result));
  return result;
};

export const signup = (userDetails) => async (dispatch) => {
  const result = await apiPost('/auth/signup', userDetails);
  if (!result?.success) {
    throw new Error(result?.message || 'Signup failed. Please check your details and try again.');
  }
  dispatch(loginAsync(result));
  return result;
};

// Re-fetches the logged-in user's own profile from the backend — the source of
// truth is always the server, never a cached copy. Call on app start whenever
// a token is present, and after anything that might change the profile.
export const fetchCurrentUser = () => async (dispatch) => {
  try {
    const result = await apiGet('/protected/users/me');
    if (result?.success) {
      dispatch(UpdateUserData(result.data));
      return result.data;
    }
    dispatch(logoutAsync());
    return null;
  } catch (error) {
    // Token is invalid/expired and couldn't be refreshed — the session is dead.
    dispatch(logoutAsync());
    return null;
  }
};

export const logout = () => async (dispatch) => {
  dispatch(logoutAsync());
};

export const updateUser = (data) => async (dispatch) => {
  dispatch(UpdateUserData(data));
};

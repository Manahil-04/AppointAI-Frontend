import { apiGet, apiPost } from '../../config/axiosIntance'; // Assume these functions handle HTTP requests
import { showErrorAlert, showSuccessAlert } from '../actions/alertActions'; // Assume these are alert actions

const userMiddleware = {
  CreateUser: (userData) => {
    return async (dispatch) => {
      try {
        const response = await apiPost('/protected/users/', userData);

        if (response.success) {
          dispatch(showSuccessAlert("User created successfully"));
          return response;
        } else {
          dispatch(showErrorAlert("Error: User creation failed"));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert("Error: Unable to create user"));
        throw e;
      }
    };
  },

  // Get all users (calls the /getallusers route)
  GetAllUsers: () => {
    return async (dispatch, getState) => {
      return new Promise(async (resolve, reject) => {
        try {
          const response = await apiGet('/protected/users/');

          if (response.success) {
            dispatch(showSuccessAlert("Users fetched successfully"));
            resolve(response);
          } else {
            dispatch(showErrorAlert("Error: Users not fetched"));
            reject(response);
          }
        } catch (e) {
          dispatch(showErrorAlert("Error: Unable to fetch users"));
          reject(e);
        }
      });
    };
  },

  GetUserDetails: (userID) => {
    return async (dispatch) => {
      return new Promise(async (resolve, reject) => {
        try {
          const response = await apiGet(`/protected/users/${userID}`);

          if (response.success) {
            dispatch(showSuccessAlert("Users fetched successfully"));
            resolve(response);
          } else {
            dispatch(showErrorAlert("Error: Users not fetched"));
            reject(response);
          }
        } catch (e) {
          dispatch(showErrorAlert("Error: Unable to fetch users"));
          reject(e);
        }
      });
    };
  },

  };

export default userMiddleware;

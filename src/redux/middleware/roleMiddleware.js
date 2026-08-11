import { apiGet, apiPost, apiDelete, apiPut } from '../../config/axiosIntance'; // Assume these functions handle HTTP requests
import { showErrorAlert, showSuccessAlert } from '../actions/alertActions'; // Assume these are alert actions

const roleMiddleware = {
  // Create a new role
  CreateRole: (roleData) => {
    return async (dispatch) => {
      try {
        const response = await apiPost('/protected/role/', roleData);

        if (response.success) {
          dispatch(showSuccessAlert("Role created successfully"));
          return response;
        } else {
          dispatch(showErrorAlert("Error: Role creation failed"));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert("Error: Unable to create role"));
        throw e;
      }
    };
  },

  UpdateRole: (id, roleData) => {
    return async (dispatch) => {
      try {
        const response = await apiPut(`/protected/role/${id}`, roleData);

        if (response.success) {
          dispatch(showSuccessAlert("Role updated successfully"));
          return response;
        } else {
          dispatch(showErrorAlert("Error: Role updation failed"));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert("Error: Unable to update role"));
        throw e;
      }
    };
  },

  // Get all roles
  GetAllRoles: () => {
    return async (dispatch) => {
      try {
        const response = await apiGet('/protected/role/');

        if (response.success) {
          dispatch(showSuccessAlert("Roles fetched successfully"));
          return response;
        } else {
          dispatch(showErrorAlert("Error: Roles not fetched"));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert("Error: Unable to fetch roles"));
        throw e;
      }
    };
  },

  // Delete a role
  DeleteRole: (id) => {
    return async (dispatch) => {
        try {
        const response = await apiDelete(`/protected/role/${id}`); 

        if (response.success) {
            dispatch(showSuccessAlert("Role deleted successfully"));
            return response;
        } else {
            dispatch(showErrorAlert("Error: Role not deleted"));
            throw response;
        }
        } catch (e) {
        dispatch(showErrorAlert("Error: Unable to delete role"));
        throw e;
        }
    };
    },

};

export default roleMiddleware;

//DeleteRole
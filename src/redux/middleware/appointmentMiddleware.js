import { apiGet, apiPost } from '../../config/axiosIntance'; // Assume these functions handle HTTP requests
import { showErrorAlert, showSuccessAlert } from '../actions/alertActions'; // Assume these are alert actions

const appointmentMiddleware = {
  // Create a new appointments
  createAppointment: (appointmentData) => {
    return async (dispatch) => {
      try {
        const response = await apiPost('/protected/appointment/', appointmentData);

        if (response.success) {
          dispatch(showSuccessAlert("Appointment created successfully"));
          return response;
        } else {
          dispatch(showErrorAlert("Error: Appointment creation failed"));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert("Error: Unable to create appointment"));
        throw e;
      }
    };
  },

  // Get all appointments
  getAllAppointments: () => {
    return async (dispatch) => {
      try {
        const response = await apiGet('/protected/appointment/');

        if (response.success) {
          dispatch(showSuccessAlert("Appointments fetched successfully"));
          return response;
        } else {
          dispatch(showErrorAlert("Error: Appointments not fetched"));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert("Error: Unable to fetch appointments"));
        throw e;
      }
    };
  },

  getAllAppointmentsByUserID: (userID) => {
    return async (dispatch) => {
      try {
        const response = await apiGet(`/protected/appointment/user/${userID}`);

        if (response.success) {
          dispatch(showSuccessAlert("Appointments fetched successfully"));
          return response;
        } else {
          dispatch(showErrorAlert("Error: Appointments not fetched"));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert("Error: Unable to fetch appointments"));
        throw e;
      }
    };
  },
};

export default appointmentMiddleware;

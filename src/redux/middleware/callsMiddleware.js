import { apiGet, apiPost } from '../../config/axiosIntance';
import { showErrorAlert, showSuccessAlert } from '../actions/alertActions';

const callsMiddleware = {
  // Create a new call
  createCall: (callData) => {
    return async (dispatch) => {
      try {
        const response = await apiPost('/protected/calls/', callData);

        if (response.success) {
          dispatch(showSuccessAlert("Call created successfully"));
          return response;
        } else {
          dispatch(showErrorAlert("Error: Call creation failed"));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert("Error: Unable to create call"));
        throw e;
      }
    };
  },

  // Get all calls
  getAllCalls: () => {
    return async (dispatch) => {
      try {
        const response = await apiGet('/protected/calls/');

        if (response.success) {
          dispatch(showSuccessAlert("Calls fetched successfully"));
          return response;
        } else {
          dispatch(showErrorAlert("Error: Calls not fetched"));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert("Error: Unable to fetch calls"));
        throw e;
      }
    };
  },

  // Get inbound calls
  getInboundCalls: () => {
    return async (dispatch) => {
      try {
        const response = await apiGet('/protected/calls/inbound');

        if (response.success) {
          dispatch(showSuccessAlert("Inbound calls fetched successfully"));
          return response;
        } else {
          dispatch(showErrorAlert("Error: Inbound calls not fetched"));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert("Error: Unable to fetch inbound calls"));
        throw e;
      }
    };
  },

  // Get outbound calls
  getOutboundCalls: () => {
    return async (dispatch) => {
      try {
        const response = await apiGet('/protected/calls/outbound');

        if (response.success) {
          dispatch(showSuccessAlert("Outbound calls fetched successfully"));
          return response;
        } else {
          dispatch(showErrorAlert("Error: Outbound calls not fetched"));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert("Error: Unable to fetch outbound calls"));
        throw e;
      }
    };
  },

  // Get total calls count
  getTotalCallsCount: () => {
    return async (dispatch) => {
      try {
        const response = await apiGet('/protected/calls/count');

        if (response.success) {
          dispatch(showSuccessAlert("Total calls count fetched successfully"));
          return response;
        } else {
          dispatch(showErrorAlert("Error: Total calls count not fetched"));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert("Error: Unable to fetch total calls count"));
        throw e;
      }
    };
  },

  // Get average call duration
  getAverageCallDuration: () => {
    return async (dispatch) => {
      try {
        const response = await apiGet('/protected/calls/avg-duration');

        if (response.success) {
          dispatch(showSuccessAlert("Average call duration fetched successfully"));
          return response;
        } else {
          dispatch(showErrorAlert("Error: Average call duration not fetched"));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert("Error: Unable to fetch average call duration"));
        throw e;
      }
    };
  },

  // Get calls by agent
  getCallsByAgent: (agent) => {
    return async (dispatch) => {
      try {
        const response = await apiGet(`/protected/calls/agent/${agent}`);

        if (response.success) {
          dispatch(showSuccessAlert("Calls by agent fetched successfully"));
          return response;
        } else {
          dispatch(showErrorAlert("Error: Calls by agent not fetched"));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert("Error: Unable to fetch calls by agent"));
        throw e;
      }
    };
  },

  // Get average call duration by agent
  getAverageDurationByAgent: (agent) => {
    return async (dispatch) => {
      try {
        const response = await apiGet(`/protected/calls/avg-duration/${agent}`);

        if (response.success) {
          dispatch(showSuccessAlert("Average call duration by agent fetched successfully"));
          return response;
        } else {
          dispatch(showErrorAlert("Error: Average duration by agent not fetched"));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert("Error: Unable to fetch average duration by agent"));
        throw e;
      }
    };
  },
};

export default callsMiddleware;
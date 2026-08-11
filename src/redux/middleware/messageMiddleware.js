import { apiPostWithFile } from '../../config/axiosIntance';
import { showErrorAlert, showSuccessAlert } from '../actions/alertActions';

const messageMiddleware = {
  sendMessage: (ReceiverId, messageData) => {
    return async (dispatch) => {
      try {
        // messageData should be a FormData instance when files are included
        const response = await apiPostWithFile("/protected/message/send", messageData);

        if (response.success) {
          dispatch(showSuccessAlert('Message sent successfully'));
          return { success: true, message: response };
        } else {
          dispatch(showErrorAlert('Failed to send message via API'));
          return { success: false, message: response };
        }
      } catch (error) {
        console.error(error);
        dispatch(showErrorAlert('Error sending message'));
        return { success: false, message: error.message };
      }
    };
  },
};

export default messageMiddleware;

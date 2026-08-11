import { apiPost } from '../../config/axiosIntance';
import { showErrorAlert, showSuccessAlert } from '../actions/alertActions';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe("pk_test_51QEUxkEnUwu14umVvHEwCUgjmi5TAsx7fPW5YYpv77JYG715crO0ormv2FLF25zgCHQABPBsNfqGcts75tpLcy8j00dcraqF9g");


const paymentMiddleware = {
  createCheckoutSession: (cartItems) => {
    return async (dispatch) => {
      try {
        const response = await apiPost('/protected/payment/create-checkout-session', {
          cartItems,
        });

        if (response.success) {
          dispatch(showSuccessAlert('Redirecting to payment...'));
          const stripe = await stripePromise;
          const { error } = await stripe.redirectToCheckout({
            sessionId: response.data.sessionId,
          });
          if (error) {
            dispatch(showErrorAlert(`Error: ${error.message}`));
            throw error;
          }
          return response;
        } else {
          dispatch(showErrorAlert('Error: Failed to create checkout session'));
          throw response;
        }
      } catch (e) {
        dispatch(showErrorAlert('Error: Unable to initiate payment'));
        throw e;
      }
    };
  },
};

export default paymentMiddleware;
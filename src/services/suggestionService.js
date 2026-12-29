import api from '../components/api';

const submitSuggestion = async ({ category, subject, message }) => {
  try {
    const response = await api.post('/user/suggestions', {
      category,
      subject,
      message,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || new Error('Failed to submit suggestion');
  }
};

const getMySuggestions = async () => {
  try {
    const response = await api.get('/user/suggestions');
    return response.data;
  } catch (error) {
    throw error.response?.data || new Error('Failed to load suggestions');
  }
};

export const suggestionService = {
  submitSuggestion,
  getMySuggestions,
};

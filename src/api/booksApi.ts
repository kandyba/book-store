import axios from 'axios';

const endpointUrl = 'https://6921b540512fb4140be117f6.mockapi.io/books';

export const booksApi = {
  getList: async ({ onSuccess, onError }) => {
    try {
      const response = await axios.get(endpointUrl);
      onSuccess?.(response.data);
    } catch (error) {
      onError && onError(error);
      console.log(`Something went wrong: ${error}`);
    }
  },
  getById: async ({ id, onSuccess, onError }) => {
    try {
      const response = await axios.get(`${endpointUrl}/${id}`);
      const book = response.data;
      onSuccess?.(response.data);
    } catch (error) {
      onError && onError(error);
      console.log(`Something went wrong: ${error}`);
    }
  },
  create: async ({ data, onSuccess, onError }) => {
    try {
      const response = await axios.post(endpointUrl, data);

      onSuccess?.(response.data);
    } catch (error) {
      onError && onError(error);
      console.log(`Something went wrong: ${error}`);
    }
  },
  update: async ({ id, data, onSuccess, onError }) => {
    try {
      const response = await axios.put(`${endpointUrl}/${id}`, data);

      onSuccess?.(response.data);
    } catch (error) {
      onError && onError(error);
      console.log(`Something went wrong: ${error}`);
    }
  },
  deleteBook: async ({ id, onSuccess, onError }) => {
    try {
      const response = await axios.delete(`${endpointUrl}/${id}`);
      onSuccess?.(response.data);
    } catch (error) {
      onError && onError(error);
      console.log(`Something went wrong: ${error}`);
    }
  },
};

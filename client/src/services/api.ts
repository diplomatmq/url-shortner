import axios from 'axios';
import { Stats } from '../types';

const API_URL = '/api';

export const shortenUrl = async (url: string) => {
  const response = await axios.post(`${API_URL}/shorten`, { url });
  return response.data;
};

export const getStats = async (statsCode: string): Promise<Stats> => {
  const response = await axios.get(`${API_URL}/stats/${statsCode}`);
  return response.data;
};

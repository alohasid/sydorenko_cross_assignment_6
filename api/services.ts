import { Service } from '../types';

export const API_URL = 'https://69198c0e9ccba073ee933f02.mockapi.io/pools';

export const fetchServices = async (): Promise<Service[]> => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: Service[] = await response.json();
    return data;
  } catch (error) {
    console.error('Помилка при завантаженні послуг:', error);
    throw error;
  }
};
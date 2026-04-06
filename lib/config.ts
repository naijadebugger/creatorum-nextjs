export const IS_SERVER = typeof window === 'undefined';

export const BASE_URL = 
  process.env.NEXT_PUBLIC_BASE_URL || 
  (!IS_SERVER ? window.location.origin : 'http://localhost:3000');

export const API_URL = `${BASE_URL}/api`;
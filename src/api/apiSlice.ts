import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { RootState } from '../app/store'; 

export const apiSlice = createApi({
  reducerPath: 'api',
  
  baseQuery: fetchBaseQuery({ 
    baseUrl: 'http://localhost:5148/api', 
    
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken; 
      
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }), 
  
tagTypes: ['Song','Student','SongStatus','Songs','Tags','Categories'],
  
  endpoints: () => ({}), 
});
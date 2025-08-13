import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {BrowserRouter} from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

//Color Template used: https://coolors.co/c2f9bb-9ad1d4-62c370-cc3363-20063b
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5, // 5 minutes
            gcTime: 1000 * 60 * 60, // 1 hour
            refetchOnWindowFocus: false,
            retry: 2
        },
    },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>
            <App />
            <ReactQueryDevtools position="right" />
        </QueryClientProvider>
      </BrowserRouter>
  </StrictMode>,
)

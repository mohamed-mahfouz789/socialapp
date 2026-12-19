import {QueryClient,QueryClientProvider} from '@tanstack/react-query'
import { createRoot } from 'react-dom/client'
import './index.css'
import './navbar.css'
import App from './App.tsx'
import CounterContextProvider from './context/CounterContext.tsx'
import AuthContextProvider from './context/AuthContext.tsx'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'


const queryClient = new QueryClient();
createRoot(document.getElementById('root')!).render(
    <AuthContextProvider>
      <QueryClientProvider client={queryClient}>
          <ReactQueryDevtools initialIsOpen={false}/>
          <CounterContextProvider >
            <App />
        </CounterContextProvider>
      </QueryClientProvider>
    </AuthContextProvider>
)

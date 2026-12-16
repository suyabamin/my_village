import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { EditModeProvider } from './context/EditModeContext';
import { AppRoutes } from './routes/AppRoutes';
import { SeoManager } from './seo/SeoManager';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <EditModeProvider>
            <BrowserRouter>
              <SeoManager />
              <AppRoutes />
            </BrowserRouter>
          </EditModeProvider>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

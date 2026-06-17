import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './App.css';
import { DevSupport } from '@react-buddy/ide-toolbox';
import { ComponentPreviews, useInitial } from './dev';

import { NotificationProvider } from './context/NotificationProvider';
import { WishlistProvider } from './context/WishlistContext'; // ✅ ADD THIS

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <DevSupport ComponentPreviews={ComponentPreviews} useInitialHook={useInitial}>
      
      {/* ✅ WRAP EVERYTHING */}
      <NotificationProvider>
        <WishlistProvider>
          <App />
        </WishlistProvider>
      </NotificationProvider>

    </DevSupport>
  </React.StrictMode>
);
import React from 'react';
import { useLocation } from 'react-router-dom';
import Footer from './Footer';
import EditorialFooter from '../Editorial/EditorialFooter';
import { getLayoutMode } from '../../utils/routeLayout';

export default function SmartFooter() {
  const location = useLocation();
  const mode = getLayoutMode(location.pathname);

  if (mode === 'none') {
    return null;
  }

  if (mode === 'dashboard') {
    return <Footer />;
  }

  return <EditorialFooter />;
}

import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import EditorialHeader from '../Editorial/EditorialHeader';
import { getLayoutMode } from '../../utils/routeLayout';

export default function SmartHeader() {
  const location = useLocation();
  const mode = getLayoutMode(location.pathname);

  if (mode === 'none') {
    return null;
  }

  if (mode === 'dashboard') {
    return <Navbar />;
  }

  return <EditorialHeader />;
}

import React, { Fragment } from 'react';

import NormalizeStyles from './NormalizeStyles';
import BaseStyles from './BaseStyles';
import Toast from './Toast';
import Routes from './Routes';
import { ProjectProvider } from 'shared/hooks/useProject';

import './fontStyles.css';

const App = () => (
  <ProjectProvider>
    <NormalizeStyles />
    <BaseStyles />
    <Toast />
    <Routes />
  </ProjectProvider>
);

export default App;

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';


import store from './Vote/Store';
import { Provider } from 'react-redux';
import Material from './Material/Material';
import VoteApp from './Vote/Vote';





const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <VoteApp />
    </Provider>
  </React.StrictMode>
);

reportWebVitals();

import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// FIX: Fix react-router-dom import by using a namespace import.
// import * as ReactRouterDOM from 'react-router-dom';
import { HashRouter } from 'react-router-dom';


const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>
);

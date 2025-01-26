import React from 'react';
import ReactDOM from 'react-dom/client';
import { ApolloProvider, ApolloClient, InMemoryCache } from '@apollo/client';
import 'antd/dist/reset.css'; // Import Ant Design styles
import './index.css'; // Import your custom styles
import App from './App';
import reportWebVitals from './reportWebVitals';

// Set up Apollo Client
const client = new ApolloClient({
  uri: 'http://localhost:4000/graphql', // Backend GraphQL API URL
  cache: new InMemoryCache(),
});

// Create React root and render the application
const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </React.StrictMode>
);

// Start measuring performance (optional)
reportWebVitals();

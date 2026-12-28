import React from 'react';
import Layout from './components/Layout.jsx';

export default function App({ route }) {
  const { path, Page } = route;
  return (
    <React.StrictMode>
      <Layout path={path}>
        <Page />
      </Layout>
    </React.StrictMode>
  );
}

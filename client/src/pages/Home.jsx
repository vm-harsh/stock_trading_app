import React, { useContext } from 'react';
import { GeneralContext } from '../context/GeneralContext';

export default function Home() {
  const { user } = useContext(GeneralContext);

  return (
    <div className="container mt-4">
      <h2>Hello, {user?.username || 'Trader'}</h2>
      <p className="mt-2">Balance: ${user?.balance || 0}</p>
    </div>
  );
}

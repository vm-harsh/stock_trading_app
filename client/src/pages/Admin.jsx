import React from 'react';

export default function Admin() {
  return (
    <div className="container mt-4">
      <h3>Admin Dashboard</h3>
      <p>
        Use the <a href="/stocks">Stocks</a> page to add new symbols or manage inventory. You can also review orders,
        transactions, and users from the navigation bar.
      </p>
    </div>
  );
}

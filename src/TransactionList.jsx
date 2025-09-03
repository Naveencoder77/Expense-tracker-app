import React from "react";
function TransactionList({transactions, setTransactions}){
    
    function handleRemove(id) {
  const updated = transactions.map((t) =>
    t.id === id ? { ...t, isIssued: false } : t
  );
  setTransactions(updated);
  localStorage.setItem("transactions", JSON.stringify(updated)); // save back
}


 return(
<div className="trl-full">
  <h2>Recent Transactions</h2>
  <table className="trl-table">
    <thead>
      <tr>
        <th>Type</th>
        <th>Amount</th>
        <th>Category</th>
        <th>Date</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {transactions
        .filter((t) => t.isIssued !== false)
        .map((t) => (
          <tr key={t.id}>
            <td>{t.type.toUpperCase()}</td>
            <td>{t.amount}</td>
            <td>{t.category.toUpperCase()}</td>
            <td>{new Date(t.date).toLocaleString()}</td>
            <td>
              <button
                className="trl-itemBox"
                onClick={() => handleRemove(t.id)}
              >
                ❌
              </button>
            </td>
          </tr>
        ))}
    </tbody>
  </table>
</div>
 );
}
export default TransactionList
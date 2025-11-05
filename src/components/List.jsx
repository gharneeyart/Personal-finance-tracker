import React from 'react';

const List = ({ transactions, onDeleteTransaction }) => {
  if (transactions.length === 0) {
    return (
      <div className="card text-center py-8">
        <div className="text-gray-500 text-lg">No transactions found</div>
        <div className="text-gray-400 text-sm mt-2">Add some transactions to see them here</div>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Transaction History</h3>
      <div className="space-y-3">
        {transactions.map(transaction => (
          <div 
            key={transaction.id} 
            className={`p-4 rounded-lg  ${
              transaction.type === 'income' 
                ? ' bg-green-50' 
                : ' bg-red-50'
            } transition-all duration-200 hover:shadow-md`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="font-semibold text-gray-800">{transaction.category}</span>
              <span className={`font-bold text-lg ${
                transaction.type === 'income' ? 'text-green-700' : 'text-red-700'
              }`}>
                {transaction.type === 'income' ? '+' : '-'}₦{transaction.amount.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <span>{new Date(transaction.date).toLocaleDateString()}</span>
                {transaction.notes && (
                  <>
                    <span>•</span>
                    <span className="italic">{transaction.notes}</span>
                  </>
                )}
              </div>
              <button 
                onClick={() => onDeleteTransaction(transaction.id)}
                className="btn-danger"
                aria-label="Delete transaction"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default List;
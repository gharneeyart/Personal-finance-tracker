import React from 'react';

const Summary = ({ transactions }) => {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = totalIncome - totalExpenses;

  const categoryBreakdown = transactions.reduce((acc, transaction) => {
    if (!acc[transaction.category]) {
      acc[transaction.category] = { income: 0, expense: 0 };
    }
    acc[transaction.category][transaction.type] += transaction.amount;
    return acc;
  }, {});



  return (
    <div className="card">
      <h3 className="text-xl font-semibold text-gray-800 mb-6">Financial Summary</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
          <h4 className="text-green-800 font-semibold mb-2">Total Income</h4>
          <div className="text-2xl font-bold text-green-600">₦{totalIncome.toFixed(2)}</div>
        </div>
        
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
          <h4 className="text-red-800 font-semibold mb-2">Total Expenses</h4>
          <div className="text-2xl font-bold text-red-600">₦{totalExpenses.toFixed(2)}</div>
        </div>
        
        <div className={`border rounded-lg p-4 text-center ${
          netBalance >= 0 
            ? 'bg-green-50 border-green-200' 
            : 'bg-red-50 border-red-200'
        }`}>
          <h4 className={`font-semibold mb-2 ${
            netBalance >= 0 ? 'text-green-800' : 'text-red-800'
          }`}>
            Net Balance
          </h4>
          <div className={`text-2xl font-bold ${
            netBalance >= 0 ? 'text-green-600' : 'text-red-600'
          }`}>
            ₦{netBalance.toFixed(2)}
          </div>
        </div>
      </div>
       {categoryBreakdown.length == 0 ? 
       <div>
        <h4 className="text-lg font-semibold text-gray-800 mb-4">Category Breakdown</h4>
        <div className="space-y-3">
          {Object.entries(categoryBreakdown).map(([category, amounts]) => (
            <div key={category} className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="font-medium text-gray-700">{category}</span>
              <div className="flex space-x-4">
                {amounts.income > 0 && (
                  <span className="text-green-700 font-semibold">
                    +₦{amounts.income.toFixed(2)}
                  </span>
                )}
                {amounts.expense > 0 && (
                  <span className="text-red-700 font-semibold">
                    -₦{amounts.expense.toFixed(2)}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div> : ""}
      
    </div>
  );
};

export default Summary;
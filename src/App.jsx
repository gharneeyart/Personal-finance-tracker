import React, { useState, useEffect, useMemo } from 'react';
import { exportToCSV } from './utils/export';
import Charts from './components/Charts';
import List from './components/List';
import Summary from './components/Summary';
import Filter from './components/Filter';
import Form from './components/Form';
import Header from './components/Header';

const useLocalStorage = (key, defaultValue) => {
  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, value]);

  return [value, setValue];
};

function App() {
  const [transactions, setTransactions] = useLocalStorage('transactions', []);
  const [categories, setCategories] = useLocalStorage('categories', {
    income: ['Salary', 'Freelance', 'Investment', 'Gift', 'Other'],
    expense: ['Food', 'Transportation', 'Housing', 'Entertainment', 'Healthcare', 'Utilities', 'Other']
  });
  const [filters, setFilters] = useLocalStorage('filters', {
    showIncome: true,
    showExpenses: true,
    category: '',
    startDate: '',
    endDate: '',
    sortBy: 'date-desc'
  });

  const filteredTransactions = useMemo(() => {
    let filtered = transactions.filter(transaction => {
      const matchesType = 
        (filters.showIncome && transaction.type === 'income') ||
        (filters.showExpenses && transaction.type === 'expense');
      
      const matchesCategory = !filters.category || transaction.category === filters.category;
      
      const transactionDate = new Date(transaction.date);
      const matchesStartDate = !filters.startDate || transactionDate >= new Date(filters.startDate);
      const matchesEndDate = !filters.endDate || transactionDate <= new Date(filters.endDate);
      
      return matchesType && matchesCategory && matchesStartDate && matchesEndDate;
    });

    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'date-asc':
          return new Date(a.date) - new Date(b.date);
        case 'date-desc':
          return new Date(b.date) - new Date(a.date);
        case 'amount-asc':
          return a.amount - b.amount;
        case 'amount-desc':
          return b.amount - a.amount;
        default:
          return 0;
      }
    });

    return filtered;
  }, [transactions, filters]);

  const addTransaction = (transaction) => {
    setTransactions(prev => [transaction, ...prev]);
    
    if (transaction.category && !categories[transaction.type].includes(transaction.category)) {
      setCategories(prev => ({
        ...prev,
        [transaction.type]: [...prev[transaction.type], transaction.category]
      }));
    }
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(transaction => transaction.id !== id));
  };

  const handleExportCSV = () => {
    exportToCSV(transactions);
  };

  return (
    <div className="min-h-screen bg-blue-50">
      <Header/>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <Form 
              onAddTransaction={addTransaction} 
              categories={categories}
            />
            
            <Filter 
              filters={filters}
              onFilterChange={setFilters}
              categories={categories}
            />

            <div className="card">
              <button 
                onClick={handleExportCSV} 
                className="btn-success w-full"
                disabled={transactions.length === 0}
              >
                Export to CSV
              </button>
              {transactions.length === 0 && (
                <p className="text-gray-500 text-sm mt-2 text-center">
                  No data to export
                </p>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            <Summary transactions={filteredTransactions} />
            
            <Charts transactions={filteredTransactions} />
            
            <List 
              transactions={filteredTransactions}
              onDeleteTransaction={deleteTransaction}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
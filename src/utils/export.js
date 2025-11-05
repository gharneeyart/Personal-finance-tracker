export const exportToCSV = (transactions) => {
  if (transactions.length === 0) {
    alert('No transactions to export');
    return;
  }
  
  const headers = ['Type', 'Amount', 'Date', 'Category', 'Notes'];
  const csvContent = [
    headers.join(','),
    ...transactions.map(transaction => [
      transaction.type,
      transaction.amount,
      transaction.date,
      `"${transaction.category}"`,
      `"${transaction.notes || ''}"`
    ].join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `financial-transactions-${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
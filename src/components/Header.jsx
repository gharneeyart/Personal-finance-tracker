import React from 'react'

const Header = () => {
  return (
    <header className="bg-blue-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-center mb-2">Wealth Tracker</h1>
          <p className="text-base text-center text-blue-100">Monitor and analyze your income and expenses</p>
        </div>
      </header>
  )
}

export default Header
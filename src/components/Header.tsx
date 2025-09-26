import React from 'react'

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm border-b z-50 h-16">
      <div className="flex items-center justify-between px-6 h-full">
        <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-600">Welcome back!</span>
        </div>
      </div>
    </header>
  )
}

export default Header
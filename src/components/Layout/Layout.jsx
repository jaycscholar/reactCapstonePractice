import React from 'react';
import Nav from '../Nav/Nav.jsx'; 

const Layout = ({ children }) => {
  return (


    <div className="min-h-screen bg-gray-50">


      <header className="h-16 bg-white shadow-sm flex items-center">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="text-lg font-semibold">Enterprise</div>
          <Nav />
        </div>
      </header>

      <main className="flex-grow">
        <div className="container mx-auto max-w-3xl px-4 py-12">
  
          {children}
        </div>
      </main>

      <footer className="text-center text-xs text-gray-400 py-6">
        &copy; {new Date().getFullYear()} Food App
      </footer>
    </div>
  )
}


export default Layout; 
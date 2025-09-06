import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold">AI Health Module</h3>
            <p className="text-gray-400 mt-1">Advanced health analysis powered by AI</p>
          </div>
          <div className="text-gray-400">
            <p>&copy; {new Date().getFullYear()} AI Health Module. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
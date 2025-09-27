import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Amarina Search Partners</h3>
          <p className="text-slate-300 mb-6">
            Recruiting & HR Solutions, Powered by People
          </p>
          <div className="border-t border-slate-600 pt-6">
            <p className="text-slate-400">
              © 2025 Amarina Search Partners. All rights reserved. | Nashville, TN
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
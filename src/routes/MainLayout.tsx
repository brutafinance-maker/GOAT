import React from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import BottomNav from '../components/BottomNav';
import Footer from '../components/Footer';
import { Outlet } from 'react-router-dom';

const MainLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-primary">
      <Sidebar />
      
      <div className="flex-grow flex flex-col lg:pl-72 transition-all duration-500">
        <Header />
        
        <main className="flex-grow pt-24 pb-32 lg:pb-12">
          <Outlet />
        </main>

        <Footer />
      </div>

      <BottomNav />
    </div>
  );
};

export default MainLayout;

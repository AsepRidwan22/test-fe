// components/layout/Header.js
import React from "react";
import { FiMenu } from "react-icons/fi";
import ProfileCard from "../ProfileCard";

const Header = ({ collapsed, setCollapsed, activePage, user, showProfile, setShowProfile }) => {
  return (
    <header className="flex justify-between items-center mb-6">
      <div className="flex items-center space-x-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-font-primary hover:text-blue-800 focus:outline-none"
        >
          <FiMenu className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-semibold">{activePage}</h1>
      </div>
      <div className="flex items-center space-x-4 text-gray-500">
        <div className="text-sm">Selasa, 11 Juli 2023</div>
        <button className="hover:text-gray-700">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M16 10a6 6 0 11-12 0 6 6 0 0112 0z" />
          </svg>
        </button>
        <button className="hover:text-gray-700">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>
        {user && (
          <button
            className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
            onClick={() => setShowProfile(!showProfile)}
          >
            <img src={user.image} alt={user.username} className="w-6 h-6 rounded-full" />
          </button>
        )}
      </div>
      {showProfile && user && <ProfileCard user={user} />}
    </header>
  );
};

export default Header;

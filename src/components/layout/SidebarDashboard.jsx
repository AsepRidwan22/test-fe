import React from "react";
import Logo from "../../assets/logo.svg";
import {
  FiHome, FiUser, FiGrid, FiLayers, FiSearch, FiServer,
  FiKey, FiSettings, FiZap,
} from "react-icons/fi";

const SidebarLink = ({ icon, label, active, collapsed, onClick }) => (
  <button
    onClick={() => onClick(label)}
    className={`flex items-center w-full space-x-1.5 px-2 py-1 rounded focus:outline-none ${
      active ? "bg-blue-50 text-primary font-medium" : "text-gray-600 hover:text-primary-600"
    }`}
  >
    {React.cloneElement(icon, {
      className: collapsed ? "w-6 h-6" : "w-5 h-5"
    })}
    {!collapsed && <span>{label}</span>}
  </button>
);

const Sidebar = ({ collapsed, activePage, onLinkClick }) => {
  return (
    <aside className={`${
      collapsed ? "w-20" : "w-64"
    } bg-white shadow-lg p-6 space-y-6 duration-300 overflow-hidden`}>
      <div className="text-xl font-bold text-font-primary flex items-center space-x-2">
        <img src={Logo} alt="Logo" className="w-8 h-8" />
        {!collapsed && <span>Vortex</span>}
      </div>
      <nav className="space-y-2 text-sm">
        <SidebarLink icon={<FiHome />} label="Dashboard" active={activePage === "Dashboard"} collapsed={collapsed} onClick={onLinkClick} />
        <SidebarLink icon={<FiKey />} label="Token" active={activePage === "Token"} collapsed={collapsed} onClick={onLinkClick} />
        
        {!collapsed && <span className="block text-xs font-semibold text-gray-400 mt-4 mb-2">DATA</span>}
        <SidebarLink icon={<FiLayers />} label="Category" active={activePage === "Category"} collapsed={collapsed} onClick={onLinkClick} />
        <SidebarLink icon={<FiSearch />} label="Source" active={activePage === "Source"} collapsed={collapsed} onClick={onLinkClick} />
        <SidebarLink icon={<FiServer />} label="Gateway" active={activePage === "Gateway"} collapsed={collapsed} onClick={onLinkClick} />
        <SidebarLink icon={<FiZap />} label="Mapper" active={activePage === "Mapper"} collapsed={collapsed} onClick={onLinkClick} />

        {!collapsed && <span className="block text-xs font-semibold text-gray-400 mt-4 mb-2">GORILLA</span>}
        <SidebarLink icon={<FiGrid />} label="Module Prompt" active={activePage === "Module Prompt"} collapsed={collapsed} onClick={onLinkClick} />

        {!collapsed && <span className="block text-xs font-semibold text-gray-400 mt-4 mb-2">SETTING</span>}
        <SidebarLink icon={<FiUser />} label="User Mangement" active={activePage === "User Mangement"} collapsed={collapsed} onClick={onLinkClick} />
        <SidebarLink icon={<FiSettings />} label="Role" active={activePage === "Role"} collapsed={collapsed} onClick={onLinkClick} />
      </nav>
    </aside>
  );
};

export default Sidebar;

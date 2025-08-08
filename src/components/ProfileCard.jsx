import React, { useState } from "react";

export default function ProfileCard({ user }) {
  const [showModal, setShowModal] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    window.location.href = "/signin";
  };

  return (
    <>
      <div className="absolute top-16 right-6 bg-white rounded-xl shadow-lg p-4 w-64 z-50">
        <div className="flex items-center space-x-3">
          <img
            src={user.image}
            alt="Avatar"
            className="w-12 h-12 rounded-full"
          />
          <div>
            <h3 className="font-semibold">
              {user.firstName} {user.lastName}
            </h3>
            <p className="text-sm text-gray-500">@{user.username}</p>
          </div>
        </div>
        <div className="mt-4 text-sm text-gray-600">
          <p>{user.email}</p>
          <p>{user.gender}</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded transition duration-200"
        >
          Logout
        </button>
      </div>

      {/* Modal Konfirmasi */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 shadow-lg w-80">
            <h2 className="text-lg font-semibold mb-4">Konfirmasi Logout</h2>
            <p className="text-sm text-gray-700 mb-6">
              Apakah Anda yakin ingin logout?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
              >
                Batal
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded bg-red-500 hover:bg-red-600 text-white"
              >
                Ya, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

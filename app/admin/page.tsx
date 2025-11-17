"use client";
import '../portfolio/Portfolio.css';
import Portfilio_Items from '../Components/Portfilio_Items.jsx';
import Navbar_Admin from '../Components/Navbar_Admin.jsx';
import '../globals.css';
import { useState,useEffect } from "react";
import { refreshToken } from '../../lib/refreshToken';
import AddProjectModal from "./components/AddProjectModal.jsx"
import 'bootstrap/dist/css/bootstrap.min.css';
export default function Page() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="container py-4">
      <Navbar_Admin />
      <div className="d-flex justify-content-end mb-3">
        <button
          className="btn btn-primary mt-lg-5"
          onClick={() => setShowModal(true)}
        >
          + إضافة مشروع
        </button>
      </div>

      <Portfilio_Items type="admin" />

      {/* نافذة الإضافة */}
      {showModal && (
        <AddProjectModal
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}




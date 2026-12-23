import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import EquipmentModal from './components/EquipmentModal'

function App() {
  const [showModal, setShowModal] = useState(false);
  const [equipment, setEquipment] = useState([
    {
      id: "ROV-004",
      name: "TUNA ROV Unit #04",
      type: "ROV",
      status: "Deployed",
      updatedAt: "Dec 22, 2026",
    },
    {
      id: "TTH-150",
      name: "Fiber Optic Tether 150m",
      type: "Tether",
      status: "Operational",
      updatedAt: "Dec 22, 2026",
    },
    {
      id: "SON-102",
      name: "Multibeam Sonar Module",
      type: "Sonar",
      status: "Operational",
      updatedAt: "Dec 21, 2026",
    },
    {
      id: "BAT-202",
      name: "Li-Ion Battery Pack B2",
      type: "Battery",
      status: "Maintenance",
      updatedAt: "Dec 20, 2026",
    },
    {
      id: "SNS-309",
      name: "DVL Velocity Sensor",
      type: "Sensor",
      status: "Deployed",
      updatedAt: "Dec 22, 2026",
    },
    {
      id: "CAM-401",
      name: "HD Low-Light Camera Array",
      type: "Camera",
      status: "Offline",
      updatedAt: "Dec 19, 2026",
    },
  ]);
  const [editingEquipment, setEditingEquipment] = useState(null);

  function handleUpdateEquipment(updatedEquipment){
    setEquipment(
        equipment.map((item) =>
            item.id === updatedEquipment.id ? updatedEquipment : item
        )
    );
  }

  function handleDeleteEquipment(id){
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this equipment?"
    );
    if(confirmDelete){
      setEquipment(
        equipment.filter((item) => item.id !== id)
      );

    }

}

  return (
    <>
      <Header onAddClick={() => setShowModal(true)}/>
      <Dashboard 
        equipment={equipment}
        onEdit={(item) => {
          setEditingEquipment(item);
          setShowModal(true);
        }}
        onDelete={handleDeleteEquipment}
      />

      {showModal && (
        <EquipmentModal
          onClose={() => setShowModal(false)}
          onAddEquipment={(newEquipment)=>
            setEquipment([...equipment, newEquipment])
          }
          onUpdateEquipment={handleUpdateEquipment}
          editingEquipment={editingEquipment}
        />
      )}
    </>
  );
}

export default App;

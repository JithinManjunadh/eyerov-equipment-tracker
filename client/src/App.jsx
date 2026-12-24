import { useState, useEffect } from 'react';
import { io } from "socket.io-client";
import './App.css';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import EquipmentModal from './components/EquipmentModal';

function App() {
  const [showModal, setShowModal] = useState(false);
  const [equipment, setEquipment] = useState([]);
  // const [equipment, setEquipment] = useState([
  //   {
  //     id: "ROV-004",
  //     name: "TUNA ROV Unit #04",
  //     type: "ROV",
  //     status: "Deployed",
  //     updatedAt: "Dec 22, 2026",
  //   },
  //   {
  //     id: "TTH-150",
  //     name: "Fiber Optic Tether 150m",
  //     type: "Tether",
  //     status: "Operational",
  //     updatedAt: "Dec 22, 2026",
  //   },
  //   {
  //     id: "SON-102",
  //     name: "Multibeam Sonar Module",
  //     type: "Sonar",
  //     status: "Operational",
  //     updatedAt: "Dec 21, 2026",
  //   },
  //   {
  //     id: "BAT-202",
  //     name: "Li-Ion Battery Pack B2",
  //     type: "Battery",
  //     status: "Maintenance",
  //     updatedAt: "Dec 20, 2026",
  //   },
  //   {
  //     id: "SNS-309",
  //     name: "DVL Velocity Sensor",
  //     type: "Sensor",
  //     status: "Deployed",
  //     updatedAt: "Dec 22, 2026",
  //   },
  //   {
  //     id: "CAM-401",
  //     name: "HD Low-Light Camera Array",
  //     type: "Camera",
  //     status: "Offline",
  //     updatedAt: "Dec 19, 2026",
  //   },
  // ]);
  const [editingEquipment, setEditingEquipment] = useState(null);

  useEffect(()=>{
    const socket = io("http://localhost:5000");

    socket.on("connect",()=>{
      console.log("Connected to Socket.IO:", socket.id);
    });

    return () => {
      socket.disconnect();
    };
  },[]);

  useEffect(()=>{
    async function fetchEquipment(){
      try{
        const response = await fetch("http://localhost:5000/api/equipment");
        const data = await response.json();

        setEquipment(data);
      }catch(error){
        console.error("Failed to fetch equipment:",error);
      }
    }
    fetchEquipment();
  },[]);


  async function handleUpdateEquipment(updatedEquipment){
    try{
      const response = await fetch(
        `http://localhost:5000/api/equipment/${updatedEquipment._id}`,
        {
          method:"PUT",
          headers:{
            "Content-Type": "application/json"
          },
          body: JSON.stringify(updatedEquipment)
        }
      );
      const data = await response.json();

      if(!response.ok){
        throw new Error(data.message || "Failed to update equipment");
      }

      setEquipment((prevEquipment)=>
        prevEquipment.map((item) => 
          item._id == data._id ? data:item
        )
      );

    }catch(error){
      console.error("Error updating equipment:", error.message);
    }
  }

  async function handleDeleteEquipment(id){
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this equipment?"
    );
    if(confirmDelete){
      try{
        const response = await fetch(
          `http://localhost:5000/api/equipment/${id}`,
          {
            method:"DELETE"
          }
        );

        const data = response.json();

        if(!response.ok){
          throw new Error(data.message || "Failed to delete equipment");
        }

        setEquipment((prevEquipment) =>
          prevEquipment.filter((item)=>item._id !== id)
        );
      }catch(error){
        console.error("Error deleting equipment:", error.message);
      }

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
          onAddEquipment={async (newEquipment)=>{
            try{
              const response = await fetch("http://localhost:5000/api/equipment",{
                method:"POST",
                headers:{
                  "Content-Type": "application/json"
                },
                body: JSON.stringify(newEquipment)
              });

              const data = await response.json();

              if(!response.ok){
                throw new Error(data.message || "Failed to add equipment");
              }
              setEquipment([...equipment, newEquipment])

            }catch(error){
              console.error("Error adding equipment:", error.message);
            }

            }
          }
          onUpdateEquipment={handleUpdateEquipment}
          editingEquipment={editingEquipment}
        />
      )}
    </>
  );
}

export default App;

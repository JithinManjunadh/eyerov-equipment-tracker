import { useState,useEffect} from 'react';
import { io } from "socket.io-client";
import {Routes,Route,Navigate,useNavigate} from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import './App.css';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import EquipmentModal from './components/EquipmentModal';


function App() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [equipment, setEquipment] = useState([]);
  const [editingEquipment, setEditingEquipment] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user"));
  });

  useEffect(()=>{
    if (!user) return;

    const socket = io("http://localhost:5000",{
      auth: {
        token: localStorage.getItem("token")
      }
    });

    socket.on("connect",()=>{
      console.log("Connected to Socket.IO:", socket.id);
      setIsConnected(true);
    });

    socket.on("disconnect",()=>{
      console.log("Disconnected from Socket.IO");
      setIsConnected(false);
    });

    socket.on("connect_error", () => {
      setIsConnected(false);
    });

    socket.on("equipmentAdded", (newEquipment)=>{
      setEquipment((prevEquipment)=>[
        ...prevEquipment,
        newEquipment
      ]);
    });

    socket.on("equipmentUpdated",(updatedEquipment)=>{
      setEquipment((prevEquipment)=>
        prevEquipment.map((item)=>
          item._id === updatedEquipment._id ? updatedEquipment : item
        )
      );
    });

    socket.on("equipmentDeleted",(deletedId)=>{
      setEquipment((prevEquipment)=>
        prevEquipment.filter((item) => item._id !== deletedId)
      );
    })

    return () => {
      socket.disconnect();
    };
  },[user]);

  useEffect(()=>{
    if (!user) return;

    async function fetchEquipment(){
      try{
        const response = await fetch("http://localhost:5000/api/equipment",{
          headers:{
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });

        if(response.status===401){
          handleLogout();
          return;
        }

        const data = await response.json();

        if(!response.ok){
          throw new Error(data.message || "Failed to fetch equipment");
        }

        setEquipment(data);
      }catch(error){
        console.error("Failed to fetch equipment:",error);
      }
    }
    fetchEquipment();
  },[user]);


  async function handleUpdateEquipment(updatedEquipment){
    try{
      const response = await fetch(
        `http://localhost:5000/api/equipment/${updatedEquipment._id}`,
        {
          method:"PUT",
          headers:{
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`
          },
          body: JSON.stringify(updatedEquipment)
        }
      );

      if(response.status===401){
          handleLogout();
          return;
      }
        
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
      throw error;
      // console.error("Error updating equipment:", error.message);
    }
  }

  function handleStatusChange(id, newStatus){
    const item = equipment.find((item) => item._id === id);

    if(item){
      handleUpdateEquipment({
          ...item,
          status: newStatus
      });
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
            method:"DELETE",
            headers:{
              Authorization: `Bearer ${localStorage.getItem("token")}`
            }
          }
        );

        if(response.status===401){
          handleLogout();
          return;
        }

        const data = await response.json();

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

  function handleLogout(){
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    navigate("/login");
  }

return(
    <Routes>
      <Route path="/" element={
        user ? (
          <>
            <Header onAddClick={() => {
              setEditingEquipment(null);
              setShowModal(true);
            }}
              onLoginClick={() => navigate("/login")}
              onLogout={handleLogout}
              isConnected={isConnected}
              user={user}
            />
            <Dashboard 
              equipment={equipment}
              onEdit={(item) => {
                setEditingEquipment(item);
                setShowModal(true);
              }}
              onStatusChange={handleStatusChange}
              onDelete={handleDeleteEquipment}
            />

            {showModal && (
              <EquipmentModal
                onClose={() => {
                  setShowModal(false);
                  setEditingEquipment(null);
                }}
                onAddEquipment={async (newEquipment)=>{
                  try{
                    const response = await fetch("http://localhost:5000/api/equipment",{
                      method:"POST",
                      headers:{
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                      },
                      body: JSON.stringify(newEquipment)
                    });

                    if(response.status===401){
                      handleLogout();
                      return;
                    }

                    const data = await response.json();

                    if(!response.ok){
                      throw new Error(data.message || "Failed to add equipment");
                    }
                    setEquipment((prevEquipment) =>
                      prevEquipment.some((item) => item._id === data._id) ? prevEquipment : [...prevEquipment, data]
                    );

                  }catch(error){
                    throw error;
                    // console.error("Error adding equipment:", error.message);
                  }

                  }
                }
                onUpdateEquipment={handleUpdateEquipment}
                editingEquipment={editingEquipment}
              />
            )}
          </>
        ) : (
          <Navigate to="/login" replace />
        )
      } />

      <Route path="/login" element={<Login onLoginSuccess={(loggedInUser) => setUser(loggedInUser)} />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
}



export default App;

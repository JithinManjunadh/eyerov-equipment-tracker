import { useState } from "react";
import "./EquipmentModal.css";

function EquipmentModal({onClose,onAddEquipment,onUpdateEquipment,editingEquipment}){
    const [formData, setFormData] = useState(
        editingEquipment || {
            name:"",
            type:"",
            status:"Operational",
            notes:""
        }
    );
    function handleSubmit(e){
        
        e.preventDefault();

        if (editingEquipment) {
        onUpdateEquipment({
            ...editingEquipment,
            ...formData,
            updatedAt: new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "2-digit",
                year: "numeric",
            })
        });
        } else {
            const newEquipment = {
                ...formData,
                id: `EQ-${Date.now()}`,
                updatedAt: new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "2-digit",
                year: "numeric",
            })
        };

        onAddEquipment(newEquipment);
        }

        onClose();
    }

    return (
        <div className="modal-overlay">
            <div className="modal-content">

                <div className="modal-header">
                    <h2>{editingEquipment ? "Edit Equipment" : "Add Equipment"}</h2>
                    <button className="close-btn" onClick={onClose}>X</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Equipment Name:</label>
                        <input type="text" placeholder="Enter equipment name" value={formData.name} onChange={(e) => 
                            setFormData({...formData,name:e.target.value})
                        }
                        />
                    </div>

                    <div className="form-group">
                        <label>Equipment Type:</label>
                        <select 
                            value={formData.type} 
                            onChange={(e)=>
                                setFormData({...formData,type:e.target.value})
                            }
                        >
                            <option value="">Select Equipment Type</option>
                            <option>ROV</option>
                            <option>Tether</option>
                            <option>Sonar</option>
                            <option>Battery</option>
                            <option>Sensor</option>
                            <option>Camera</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Status</label>
                        <select value={formData.status}
                            onChange={(e)=>
                                setFormData({...formData, status:e.target.value})
                            }
                        >
                            <option>Operational</option>
                            <option>Deployed</option>
                            <option>Maintenance</option>
                            <option>Offline</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Notes</label>
                        <textarea placeholder="Enter equipment details (optional)"
                        value={formData.notes}
                        onChange={(e) =>
                            setFormData({ ...formData, notes: e.target.value })
                        }
                        />
                    </div>

                    <div className="form-actions">
                        <button type="button" onClick={onClose}>Cancel</button>
                        <button type="submit"> {editingEquipment ? "Save Changes" : "Add Equipment"}</button>
                    </div>


                </form>

            </div>
        </div>
    );
}

export default EquipmentModal;
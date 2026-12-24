import { useState } from "react";
import "./EquipmentTable.css";

function EquipmentTable({equipment,onEdit,onDelete}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const searchedEquipment  = equipment.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.notes || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredEquipment = searchedEquipment.filter((item) =>
    selectedStatus === "All" || item.status === selectedStatus
  );

  return (
    <div className="equipment-container">
        <div className="equipment-search">
            <input
                type="text"
                placeholder="Search by equipment name, ID, type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>

        <div className="equipment-filter">
            <button
                className={selectedStatus === "All" ? "active" : ""}
                onClick={() => setSelectedStatus("All")}
            >
                All
            </button>

            <button
                className={selectedStatus === "Operational" ? "active" : ""}
                onClick={() => setSelectedStatus("Operational")}
            >
                Operational
            </button>

            <button
                className={selectedStatus === "Deployed" ? "active" : ""}
                onClick={() => setSelectedStatus("Deployed")}
            >
                Deployed
            </button>

            <button
                className={selectedStatus === "Maintenance" ? "active" : ""}
                onClick={() => setSelectedStatus("Maintenance")}
            >
                Maintenance
            </button>

            <button
                className={selectedStatus === "Offline" ? "active" : ""}
                onClick={() => setSelectedStatus("Offline")}
            >
                Offline
            </button>
        </div>

        <div className="equipment-table">
            <table>

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Equipment Name</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Last Updated</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredEquipment.length === 0 && (
                        <tr>
                            <td colSpan="6" >No equipment found.
                            </td>
                        </tr>
                    )}
                    {filteredEquipment.map((item) => (
                        <tr key={item._id}>
                            <td>{item.equipmentId}</td>
                            <td>{item.name}</td>
                            <td>{item.type}</td>
                            <td>
                                <span className={`status-badge ${item.status.toLowerCase()}`}>
                                    {item.status}
                                </span>
                            </td>
                            <td>{new Date(item.updatedAt).toLocaleDateString()}</td>
                            <td>
                                <button onClick={() => onEdit(item)}>Edit</button>
                                <button onClick={() => onDelete(item._id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  )


}

export default EquipmentTable;
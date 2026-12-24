import Stats from "./Stats";
import EquipmentTable from "./EquipmentTable";
import "./Dashboard.css";

function Dashboard({equipment,onEdit,onDelete,onStatusChange}) {
    return (
        <section className="dashboard-content">

            <div className="dashboard-heading">
                <h1>Inventory</h1>
                <p>Manage and monitor your underwater equipment</p>
            </div>

            <Stats equipment={equipment} />

            <EquipmentTable
                equipment={equipment}
                onEdit={onEdit}
                onDelete={onDelete}
                onStatusChange={onStatusChange}
            />

        </section>
    )
}

export default Dashboard;
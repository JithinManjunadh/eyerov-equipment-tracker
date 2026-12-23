import StatCard from "./StatCard";
import "./Stats.css";

function Stats({equipment}){

    const totalAssets = equipment.length;

    const operationalCount = equipment.filter(item => item.status === "Operational").length;

    const deployedCount = equipment.filter(item => item.status === "Deployed").length;

    const maintenanceOfflineCount = equipment.filter(item => item.status === "Maintenance" || item.status === "Offline").length;

    return (
        <div className="stats-container">
            <StatCard
                title="Total Assets"
                value={totalAssets}
                description="All registered equipment"
            />

            <StatCard
                title="Operational"
                value={operationalCount}
                description="Ready for deployment"
            />

            <StatCard
                title="Deployed"
                value={deployedCount}
                description="Currently in missions"
            />

            <StatCard
                title="Maintenance / Offline"
                value={maintenanceOfflineCount}
                description="Requires attention"
            />
        </div>
    )
}

export default Stats;
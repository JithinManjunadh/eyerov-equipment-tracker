function StatCard({title, value, description}) {
    return (
        <div className="stat-card">
            <h3>{title}</h3>
            <p className={title === "Total Assets" ? "total" :
                title === "Operational" ? "operational" :
                title === "Deployed" ? "deployed" : "maintenance"}>{value}</p>
            <span>{description}</span>
        </div>
    );
}

export default StatCard;
import "./Header.css"

function Header({onAddClick}){
    return (
        <header className="app-header">

            <div className="header-logo">
                <h2>EyeROV</h2>
                <span>Equipment Tracker</span>
            </div>

            <div className="header-actions">

                <div className="connection-status">
                    <span className="status-dot"></span>
                    <span>Live Sync Active</span>
                </div>

                <button className="add-equipment-btn" onClick={onAddClick}>
                    + Add Equipment
                </button>

            </div>

        </header>
    )
}

export default Header;
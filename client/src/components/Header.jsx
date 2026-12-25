import "./Header.css"

function Header({onAddClick,isConnected,onLoginClick,user,onLogout}){
    return (
        <header className="app-header">

            <div className="header-logo">
                <div className="logo-text">
                    <h2>EyeROV</h2>
                    <span>Equipment Tracker</span>
                </div>

                <div className={`connection-status ${isConnected ? "connected" : "disconnected"}`}>
                    <span className="status-dot"></span>
                    <span>{isConnected ? "Live Sync Active" : "Live Sync Offline"}</span>
                </div>
            </div>

            <div className="header-actions">



                {user? (
                    <>
                        <span>Welcome, {user.name}</span>
                        <button className="login-btn" onClick={onLogout}>Logout</button>
                    </>
                ):(
                   <button className="login-btn" onClick={onLoginClick}>
                        Login
                   </button> 
                )}

                <button className="add-equipment-btn" onClick={onAddClick}>
                    + Add Equipment
                </button>

            </div>

        </header>
    )
}

export default Header;
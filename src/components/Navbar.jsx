function Navbar() {
    return (
        <div style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "20px 10%",
            alignItems: "center"
        }}>
            <h2 style={{ fontFamily: "Bebas Neue", letterSpacing: "2px" }}>
                HOMMUTITHEP KRAISIT
            </h2>
            <div style={{ display: "flex", gap: "20px" }}>
                <a>About</a>
                <a>Capabilities</a>
                <a>Experience</a>
            </div>
        </div>
    )
}

export default Navbar
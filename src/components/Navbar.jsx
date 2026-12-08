function Navbar(){
  return(
    <>
    <nav className="navbar">
      <div>
        <h2 className="logo">LUXORA</h2>
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Men</li>
        <li>Women</li>
        <li>Kids</li>
        <li>Collections</li>
      </ul>
      <div className="nav-actions">
        <button>Search</button>
        <button>Cart</button>
        <button>Login</button>
      </div>
    </nav>
    
    </>
  )
}
export default Navbar;
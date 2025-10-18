function Navbar() {
  return (
    <header className="navbar">
      <h2 className="logo">Movie App</h2>
      <div className="nav-right">
        <select>
          <option>En</option>
          <option>Ar</option>
        </select>
        <button className="watchlist"> <img src="\assets\heart.png" alt="icon" /> Watchlist</button>
      </div>
    </header>
  );
}

export default Navbar;

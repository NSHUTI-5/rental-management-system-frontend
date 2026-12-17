function HomePage() {
  return (
    <div className="page">
      <div className="hero">
        <div className="hero-text">
          <h2>Welcome back! Manage your rental properties.</h2>
          <p>Manage buildings, caretakers, tenants, leases, and rent payments in one place.</p>
        </div>

        <div className="cards">
          <div className="card"><strong>12</strong><span>Tenants</span></div>
          <div className="card"><strong>8</strong><span>Buildings</span></div>
        </div>

        <img className="hero-img" src="/images/house1.jpg" alt="Rental apartments" />

        <div className="hero-text">
          <h2>Property management</h2>
          <p>Manage your rental properties in one place.</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;


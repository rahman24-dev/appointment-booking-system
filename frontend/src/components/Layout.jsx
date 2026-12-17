import { NavLink } from 'react-router-dom';

export default function Layout({ children }) {
  const navItems = [
    { to: '/', label: 'Dashboard' },
    { to: '/customers', label: 'Customers' },
    { to: '/staff', label: 'Staff' },
    { to: '/appointments', label: 'Appointments' },
  ];

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">

      <header className="bg-light border-bottom px-4 py-3 d-flex justify-content-between align-items-center">
        <span className="fw-bold fs-5">📅 Appointment Booking</span>
        <span className="fw-semibold text-secondary">Admin</span>
      </header>

    
      <div className="d-flex flex-grow-1">
        <aside className="border-end p-3 bg-white" style={{ width: '210px', flexShrink: 0 }}>
          <nav className="d-flex flex-column gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-decoration-none px-3 py-2 rounded fw-medium ${
                    isActive
                      ? 'bg-primary bg-opacity-10 text-primary border border-primary'
                      : 'text-dark border border-secondary border-opacity-25'
                  }`
                }
                style={({ isActive }) => ({
                  borderStyle: isActive ? 'solid' : 'dashed',
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="flex-grow-1 p-4 bg-white">
          {children}
        </main>
      </div>
    </div>
  );
}
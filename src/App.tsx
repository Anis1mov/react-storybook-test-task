import { useState } from 'react';
import {
  Input,
  ToastProvider,
  useToast,
  SidebarMenu,
} from './components';
import type { MenuItem } from './components';
import './App.css';

const DemoApp = () => {
  const { showToast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [basicInputValue, setBasicInputValue] = useState('');
  const [clearableInputValue, setClearableInputValue] = useState('');

  const menuItems: MenuItem[] = [
    {
      id: 'home',
      label: 'Home',
      icon: '🏠',
      href: '#',
    },
    {
      id: 'components',
      label: 'Components',
      icon: '🧩',
      children: [
        {
          id: 'input',
          label: 'Input',
          href: '#input',
        },
        {
          id: 'toast',
          label: 'Toast',
          href: '#toast',
        },
        {
          id: 'sidebar',
          label: 'Sidebar',
          href: '#sidebar',
        },
      ],
    },
    {
      id: 'about',
      label: 'About',
      icon: 'ℹ️',
      href: '#about',
    },
  ];

  const handleShowToast = (type: 'success' | 'error' | 'warning' | 'info') => {
    showToast({
      message: `This is a ${type} message!`,
      type,
      title: type.charAt(0).toUpperCase() + type.slice(1),
    });
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>React Component Library Demo</h1>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <button className="demo-button" onClick={() => setSidebarOpen(true)}>
            Open Menu
          </button>
          <small style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>
            Try the SidebarMenu component
          </small>
        </div>
      </header>

      <main className="app-main">
        <section className="demo-section">
          <h2>Input Component</h2>
          <div className="demo-grid">
            <div className="demo-item">
              <label>Basic Input:</label>
              <Input
                placeholder="Enter text..."
                value={basicInputValue}
                onChange={e => setBasicInputValue(e.target.value)}
              />
            </div>

            <div className="demo-item">
              <label>Input with Clear:</label>
              <Input
                placeholder="Enter text..."
                clearable
                value={clearableInputValue}
                onChange={e => setClearableInputValue(e.target.value)}
                onClear={() => setClearableInputValue('')}
              />
            </div>

            <div className="demo-item">
              <label>Password Input:</label>
              <Input
                type="password"
                placeholder="Enter password..."
                showPasswordToggle
              />
            </div>

            <div className="demo-item">
              <label>Email Input:</label>
              <Input type="email" placeholder="example@email.com" clearable />
            </div>
          </div>
        </section>

        <section className="demo-section">
          <h2>Toast Component</h2>
          <div className="demo-buttons">
            <button
              className="demo-button demo-button--success"
              onClick={() => handleShowToast('success')}
            >
              Show Success
            </button>
            <button
              className="demo-button demo-button--error"
              onClick={() => handleShowToast('error')}
            >
              Show Error
            </button>
            <button
              className="demo-button demo-button--warning"
              onClick={() => handleShowToast('warning')}
            >
              Show Warning
            </button>
            <button
              className="demo-button demo-button--info"
              onClick={() => handleShowToast('info')}
            >
              Show Info
            </button>
          </div>
        </section>

      </main>

      <SidebarMenu
        items={menuItems}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        title="Navigation"
        onItemClick={item => {
          console.log('Clicked:', item);
          setSidebarOpen(false);
        }}
      />
    </div>
  );
};

const App = () => {
  return (
    <ToastProvider position="bottom-right">
      <DemoApp />
    </ToastProvider>
  );
};

export default App;

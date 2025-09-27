import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { SidebarMenu } from './SidebarMenu';
import type { MenuItem } from './SidebarMenu';

const meta: Meta<typeof SidebarMenu> = {
  title: 'Components/SidebarMenu',
  component: SidebarMenu,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: 'boolean',
    },
    title: {
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleMenuItems: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Home',
    icon: '🏠',
    href: '/dashboard',
  },
  {
    id: 'products',
    label: 'Products',
    icon: '📦',
    children: [
      {
        id: 'products-list',
        label: 'Product List',
        href: '/products',
      },
      {
        id: 'products-categories',
        label: 'Categories',
        href: '/products/categories',
      },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: '⚙️',
    children: [
      {
        id: 'settings-general',
        label: 'General',
        href: '/settings/general',
      },
      {
        id: 'settings-users',
        label: 'Users',
        href: '/settings/users',
      },
    ],
  },
];

export const Default: Story = {
  args: {
    items: sampleMenuItems,
    isOpen: true,
    title: 'Navigation',
  },
  render: args => {
    const [isOpen, setIsOpen] = useState(true);

    return (
      <div style={{ height: '100vh', position: 'relative' }}>
        <div style={{ padding: '20px' }}>
          <button
            onClick={() => setIsOpen(true)}
            style={{
              padding: '10px 20px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              background: '#f8f9fa',
              cursor: 'pointer',
            }}
          >
            Open Menu
          </button>
        </div>

        <SidebarMenu
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
        />
      </div>
    );
  },
};

export const SimpleMenu: Story = {
  args: {
    items: [
      { id: 'home', label: 'Home', icon: '🏠', href: '/' },
      { id: 'about', label: 'About', icon: 'ℹ️', href: '/about' },
      { id: 'contact', label: 'Contact', icon: '📞', href: '/contact' },
      { id: 'help', label: 'Help', icon: '❓', href: '/help' },
    ],
    isOpen: true,
    title: 'Simple Menu',
  },
  render: args => {
    const [isOpen, setIsOpen] = useState(true);

    return (
      <div style={{ height: '100vh', position: 'relative' }}>
        <div style={{ padding: '20px' }}>
          <button
            onClick={() => setIsOpen(true)}
            style={{
              padding: '10px 20px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              background: '#f8f9fa',
              cursor: 'pointer',
            }}
          >
            Open Menu
          </button>
        </div>

        <SidebarMenu
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
        />
      </div>
    );
  },
};

export const Closed: Story = {
  args: {
    items: sampleMenuItems,
    isOpen: false,
    title: 'Closed Menu',
  },
  render: args => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ height: '100vh', position: 'relative' }}>
        <div style={{ padding: '20px' }}>
          <button
            onClick={() => setIsOpen(true)}
            style={{
              padding: '10px 20px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              background: '#f8f9fa',
              cursor: 'pointer',
            }}
          >
            Open Menu
          </button>
        </div>

        <SidebarMenu
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
        />
      </div>
    );
  },
};

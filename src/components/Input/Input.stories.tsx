import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'password', 'email', 'number', 'tel', 'url'],
    },
    clearable: {
      control: 'boolean',
    },
    showPasswordToggle: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    placeholder: {
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
  render: args => {
    const [value, setValue] = useState('');
    return (
      <div style={{ width: '300px' }}>
        <Input
          {...args}
          value={value}
          onChange={e => setValue(e.target.value)}
        />
      </div>
    );
  },
};

export const WithClear: Story = {
  args: {
    placeholder: 'Enter text...',
    clearable: true,
  },
  render: args => {
    const [value, setValue] = useState('');
    return (
      <div style={{ width: '300px' }}>
        <Input
          {...args}
          value={value}
          onChange={e => setValue(e.target.value)}
          onClear={() => setValue('')}
        />
      </div>
    );
  },
};

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: 'Enter password...',
    showPasswordToggle: true,
  },
  render: args => {
    const [value, setValue] = useState('');
    return (
      <div style={{ width: '300px' }}>
        <Input
          {...args}
          value={value}
          onChange={e => setValue(e.target.value)}
        />
      </div>
    );
  },
};

export const PasswordWithClear: Story = {
  args: {
    type: 'password',
    placeholder: 'Enter password...',
    clearable: true,
  },
  render: args => {
    const [value, setValue] = useState('');
    return (
      <div style={{ width: '300px' }}>
        <Input
          {...args}
          value={value}
          onChange={e => setValue(e.target.value)}
          onClear={() => setValue('')}
        />
      </div>
    );
  },
};

export const Email: Story = {
  args: {
    type: 'email',
    placeholder: 'example@email.com',
    clearable: true,
  },
  render: args => {
    const [value, setValue] = useState('');
    return (
      <div style={{ width: '300px' }}>
        <Input
          {...args}
          value={value}
          onChange={e => setValue(e.target.value)}
          onClear={() => setValue('')}
        />
      </div>
    );
  },
};

export const Number: Story = {
  args: {
    type: 'number',
    placeholder: 'Enter number...',
    clearable: true,
  },
  render: args => {
    const [value, setValue] = useState('');
    return (
      <div style={{ width: '300px' }}>
        <Input
          {...args}
          value={value}
          onChange={e => setValue(e.target.value)}
          onClear={() => setValue('')}
        />
      </div>
    );
  },
};

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled field',
    disabled: true,
    value: 'Cannot edit',
  },
};

export const Sizes: Story = {
  render: () => {
    const [smallValue, setSmallValue] = useState('');
    const [standardValue, setStandardValue] = useState('');
    const [largeValue, setLargeValue] = useState('');
    
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          width: '300px',
        }}
      >
        <div>
          <label
            style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}
          >
            Small size
          </label>
          <Input
            value={smallValue}
            onChange={e => setSmallValue(e.target.value)}
            placeholder="Small input"
            style={{ fontSize: '14px', padding: '8px 12px' }}
            clearable
            onClear={() => setSmallValue('')}
          />
        </div>
        <div>
          <label
            style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}
          >
            Standard size
          </label>
          <Input
            value={standardValue}
            onChange={e => setStandardValue(e.target.value)}
            placeholder="Standard input"
            clearable
            onClear={() => setStandardValue('')}
          />
        </div>
        <div>
          <label
            style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}
          >
            Large size
          </label>
          <Input
            value={largeValue}
            onChange={e => setLargeValue(e.target.value)}
            placeholder="Large input"
            style={{ fontSize: '18px', padding: '16px 20px' }}
            clearable
            onClear={() => setLargeValue('')}
          />
        </div>
      </div>
    );
  },
};

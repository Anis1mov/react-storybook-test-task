import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast } from './Toast';
import { ToastProvider, useToast } from './ToastContainer';

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: () => {
    const ToastDemo = () => {
      const { showToast } = useToast();

      return (
        <div style={{ padding: '20px' }}>
          <h3>Toast Types</h3>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={() =>
                showToast({
                  message: 'Operation completed successfully!',
                  type: 'success',
                  title: 'Success',
                })
              }
              style={{
                padding: '10px 20px',
                border: 'none',
                borderRadius: '4px',
                background: '#28a745',
                color: 'white',
                cursor: 'pointer',
              }}
            >
              Show Success
            </button>

            <button
              onClick={() =>
                showToast({
                  message: 'An error occurred while performing the operation',
                  type: 'error',
                  title: 'Error',
                })
              }
              style={{
                padding: '10px 20px',
                border: 'none',
                borderRadius: '4px',
                background: '#dc3545',
                color: 'white',
                cursor: 'pointer',
              }}
            >
              Show Error
            </button>

            <button
              onClick={() =>
                showToast({
                  message: 'Please check the entered data',
                  type: 'warning',
                  title: 'Warning',
                })
              }
              style={{
                padding: '10px 20px',
                border: 'none',
                borderRadius: '4px',
                background: '#ffc107',
                color: 'black',
                cursor: 'pointer',
              }}
            >
              Show Warning
            </button>

            <button
              onClick={() =>
                showToast({
                  message: 'Here is useful information for you',
                  type: 'info',
                  title: 'Information',
                })
              }
              style={{
                padding: '10px 20px',
                border: 'none',
                borderRadius: '4px',
                background: '#17a2b8',
                color: 'white',
                cursor: 'pointer',
              }}
            >
              Show Info
            </button>
          </div>
        </div>
      );
    };

    return (
      <ToastProvider position="bottom-right">
        <ToastDemo />
      </ToastProvider>
    );
  },
};


import type { Meta, StoryObj } from '@storybook/react-vite';
import InputField from './Input';

const meta = {
  title: 'Components/InputField',
  component: InputField,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof InputField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter username',
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter email',
    invalid: true,
    errorMessage: 'Invalid email address',
  },
};

export const PasswordToggle: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter password',
    showPasswordToggle: true,
  },
};

export const WithTyping: Story = {
  args: {
    label: 'Name',
    placeholder: 'Type your name...',
  },
};

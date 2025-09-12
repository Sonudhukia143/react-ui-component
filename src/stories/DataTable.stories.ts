import type { Meta, StoryObj } from '@storybook/react-vite';
import { DataTable } from './DataTable';
import type { Column } from './DataTable';

interface User extends Record<string, unknown> {
  id: number;
  name: string;
  age: number;
}

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
];

const data: User[] = [
  { id: 1, name: 'Alice', age: 24 },
  { id: 2, name: 'Bob', age: 29 },
  { id: 3, name: 'Charlie', age: 22 },
  { id: 4, name: 'Diana', age: 35 },
];

const meta = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    data: data as Record<string, unknown>[],
    columns: columns as Column<Record<string, unknown>>[],
  },
};

export const LoadingState: Story = {
  args: {
    data: [],
    columns: columns as Column<Record<string, unknown>>[],
    loading: true,
  },
};

export const EmptyState: Story = {
  args: {
    data: [],
    columns: columns as Column<Record<string, unknown>>[],
  },
};

export const SortAndSelect: Story = {
  args: {
    data: data as Record<string, unknown>[],
    columns: columns as Column<Record<string, unknown>>[],
    selectable: true,
  },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination } from './Pagination';

const meta: Meta<typeof Pagination> = { title: 'Navigation et retours/Pagination', component: Pagination, tags: ['autodocs'], args: { pageCount: 12 } };
export default meta;
type Story = StoryObj<typeof Pagination>;

export const Playground: Story = {};
export const MiddlePage: Story = { args: { defaultPage: 6 } };
export const LastPage: Story = { args: { defaultPage: 12 } };

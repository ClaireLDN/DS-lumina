import type { Meta, StoryObj } from '@storybook/react-vite';
import { Header } from './Header';

const meta: Meta<typeof Header> = { title: 'Navigation et retours/Header', component: Header, tags: ['autodocs'], parameters: { layout: 'fullscreen' }, args: { device: 'desktop' }, argTypes: { device: { control: 'inline-radio', options: ['desktop', 'mobile'] } } };
export default meta;
type Story = StoryObj<typeof Header>;

export const Desktop: Story = {};
export const Mobile: Story = { args: { device: 'mobile' }, globals: { viewport: { value: 'mobile' } } };

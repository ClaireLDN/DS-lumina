import type { Meta, StoryObj } from '@storybook/react-vite';
import { Footer } from './Footer';

const meta: Meta<typeof Footer> = { title: 'Navigation et retours/Footer', component: Footer, tags: ['autodocs'], parameters: { layout: 'fullscreen' }, args: { device: 'desktop' }, argTypes: { device: { control: 'inline-radio', options: ['desktop', 'mobile'] } } };
export default meta;
type Story = StoryObj<typeof Footer>;

export const Desktop: Story = {};
export const Mobile: Story = { args: { device: 'mobile' }, globals: { viewport: { value: 'mobile' } } };

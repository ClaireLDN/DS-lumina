import type { Meta, StoryObj } from '@storybook/react-vite';
import { ContactForm } from './ContactForm';

const meta: Meta<typeof ContactForm> = { title: 'Immobilier/Contact form', component: ContactForm, tags: ['autodocs'], parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof ContactForm>;

export const Default: Story = {};
export const Sent: Story = { args: { sent: true } };

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Logo } from './Logo';

const meta: Meta<typeof Logo> = {
  title: 'Navigation et retours/Logo',
  component: Logo,
  tags: ['autodocs'],
  args: { type: 'lockup', theme: 'light' },
  argTypes: { type: { control: 'inline-radio', options: ['lockup', 'icon'] }, theme: { control: 'inline-radio', options: ['light', 'dark'] } },
};
export default meta;
type Story = StoryObj<typeof Logo>;

export const Lockup: Story = {};
export const LockupDark: Story = { args: { theme: 'dark' } };
export const Icon: Story = { args: { type: 'icon' } };
export const IconDark: Story = { args: { type: 'icon', theme: 'dark' } };

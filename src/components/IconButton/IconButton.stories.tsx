import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton, type IconButtonProps } from './IconButton';
import { StateGrid } from '../../lib/StateGrid';

const meta: Meta<typeof IconButton> = {
  title: 'Controls/Icon button',
  component: IconButton,
  tags: ['autodocs'],
  args: { 'aria-label': 'Ajouter aux favoris', icon: 'favorite', variant: 'primary' },
  argTypes: { variant: { control: 'inline-radio', options: ['primary', 'secondary', 'outlined'] } },
};
export default meta;
type Story = StoryObj<typeof IconButton>;

export const Playground: Story = {};
export const AllVariantsAndStates: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <StateGrid
      cols={['Default', 'Hover', 'Focus', 'Disabled']}
      rows={['primary', 'secondary', 'outlined']}
      cell={(r, c) => (
        <IconButton aria-label="Ajouter aux favoris" variant={r as IconButtonProps['variant']} disabled={c === 'Disabled'} previewState={c === 'Hover' ? 'hover' : c === 'Focus' ? 'focus' : undefined} />
      )}
    />
  ),
};

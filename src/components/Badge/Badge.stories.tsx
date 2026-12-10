import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const meta: Meta<typeof Badge> = {
  title: 'Affichage/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: 'Nouveau', tone: 'primary' },
  argTypes: { tone: { control: 'inline-radio', options: ['primary', 'neutral', 'success', 'warning', 'error'] } },
};
export default meta;
type Story = StoryObj<typeof Badge>;

export const Playground: Story = {};
export const AllTones: Story = {
  render: () => (
    <div className="flex gap-3">
      <Badge tone="primary">Nouveau</Badge>
      <Badge tone="neutral">Visite virtuelle</Badge>
      <Badge tone="success">Disponible</Badge>
      <Badge tone="warning">Sous offre</Badge>
      <Badge tone="error">Vendu</Badge>
    </div>
  ),
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, type ButtonProps } from './Button';
import { StateGrid } from '../../lib/StateGrid';

const meta: Meta<typeof Button> = {
  title: 'Controls/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Contacter l’agence', variant: 'primary', size: 'md' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'inverted', 'outlined'] },
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    icon: { control: 'select', options: [undefined, 'add', 'search', 'favorite', 'mail', 'call'] },
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Playground: Story = {};
export const WithIcon: Story = { args: { icon: 'add', children: 'Ajouter un filtre' } };

const variants: ButtonProps['variant'][] = ['primary', 'secondary', 'inverted', 'outlined'];
export const AllVariantsAndStates: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <StateGrid
      cols={['Default', 'Hover', 'Focus', 'Disabled']}
      rows={variants.flatMap((v) => [`${v} / md`, `${v} / lg`])}
      cell={(r, c) => {
        const [variant, size] = r.split(' / ') as [ButtonProps['variant'], ButtonProps['size']];
        return (
          <Button variant={variant} size={size} disabled={c === 'Disabled'} previewState={c === 'Hover' ? 'hover' : c === 'Focus' ? 'focus' : undefined}>
            Contacter l’agence
          </Button>
        );
      }}
    />
  ),
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from './Icon';
import { icons, type IconName } from './icons';

const meta: Meta<typeof Icon> = {
  title: 'Foundations/Icons',
  component: Icon,
  tags: ['autodocs'],
  args: { name: 'home', size: 'lg' },
  argTypes: { name: { control: 'select', options: Object.keys(icons) }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
};
export default meta;
type Story = StoryObj<typeof Icon>;

export const Playground: Story = {};
export const AllIcons: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4 p-6 text-icon-default">
      {(Object.keys(icons) as IconName[]).map((n) => (
        <div key={n} className="flex flex-col items-center gap-2 type-caption text-text-muted">
          <Icon name={n} />
          {n}
        </div>
      ))}
    </div>
  ),
};

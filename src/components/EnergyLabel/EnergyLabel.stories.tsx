import type { Meta, StoryObj } from '@storybook/react-vite';
import { EnergyLabel } from './EnergyLabel';
import type { EnergyClass } from '../EnergyBadge/EnergyBadge';

const classes: EnergyClass[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
const meta: Meta<typeof EnergyLabel> = { title: 'Immobilier/DPE et GES label', component: EnergyLabel, tags: ['autodocs'], args: { type: 'DPE', classe: 'C' }, argTypes: { type: { control: 'inline-radio', options: ['DPE', 'GES'] }, classe: { control: 'inline-radio', options: classes } } };
export default meta;
type Story = StoryObj<typeof EnergyLabel>;

export const Playground: Story = {};
export const AllClasses: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {(['DPE', 'GES'] as const).map((t) => <div key={t} className="flex flex-wrap gap-8">{classes.map((c) => <EnergyLabel key={c} type={t} classe={c} />)}</div>)}
    </div>
  ),
};

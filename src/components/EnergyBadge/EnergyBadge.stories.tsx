import type { Meta, StoryObj } from '@storybook/react-vite';
import { EnergyBadge, type EnergyClass } from './EnergyBadge';
import { StateGrid } from '../../lib/StateGrid';

const classes: EnergyClass[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
const meta: Meta<typeof EnergyBadge> = { title: 'Immobilier/Energy badge', component: EnergyBadge, tags: ['autodocs'], args: { type: 'DPE', classe: 'C' }, argTypes: { type: { control: 'inline-radio', options: ['DPE', 'GES'] }, classe: { control: 'inline-radio', options: classes } } };
export default meta;
type Story = StoryObj<typeof EnergyBadge>;

export const Playground: Story = {};
export const AllVariants: Story = { render: () => <StateGrid cols={classes} rows={['DPE', 'GES']} cell={(r, c) => <EnergyBadge type={r as 'DPE'} classe={c as EnergyClass} />} /> };

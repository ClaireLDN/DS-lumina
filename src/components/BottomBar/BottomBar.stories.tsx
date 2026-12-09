import type { Meta, StoryObj } from '@storybook/react-vite';
import { BottomBar } from './BottomBar';

const meta: Meta<typeof BottomBar> = { title: 'Navigation et retours/Bottom bar', component: BottomBar, tags: ['autodocs'], parameters: { layout: 'padded' }, args: { active: 'accueil' }, argTypes: { active: { control: 'inline-radio', options: ['accueil', 'recherche', 'favoris', 'compte'] } } };
export default meta;
type Story = StoryObj<typeof BottomBar>;

export const Playground: Story = { render: (a) => <div className="w-[390px]"><BottomBar {...a} /></div> };
export const AllActive: Story = { render: () => <div className="flex w-[390px] flex-col gap-4">{(['accueil', 'recherche', 'favoris', 'compte'] as const).map((t) => <BottomBar key={t} active={t} />)}</div> };

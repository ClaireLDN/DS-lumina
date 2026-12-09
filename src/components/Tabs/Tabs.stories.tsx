import type { Meta, StoryObj } from '@storybook/react-vite';
import { TabItem, Tabs } from './Tabs';
import { StateGrid } from '../../lib/StateGrid';

const tabs = [{ id: 'profil', label: 'Profil' }, { id: 'favoris', label: 'Favoris' }, { id: 'alertes', label: 'Alertes' }];
const meta: Meta<typeof Tabs> = { title: 'Navigation et retours/Tabs', component: Tabs, tags: ['autodocs'], parameters: { layout: 'padded' }, args: { tabs } };
export default meta;
type Story = StoryObj<typeof Tabs>;

export const Playground: Story = { render: (a) => <div className="w-96"><Tabs {...a} /></div> };
export const WithDisabledTab: Story = { render: (a) => <div className="w-96"><Tabs {...a} tabs={[...tabs.slice(0, 2), { id: 'alertes', label: 'Alertes', disabled: true }]} /></div> };
export const TabItemStates: Story = {
  render: () => (
    <StateGrid
      cols={['Default', 'Hover', 'Selected', 'Focus', 'Disabled']}
      rows={['']}
      cell={(_, c) => <div role="tablist"><TabItem label="Description" selected={c === 'Selected'} disabled={c === 'Disabled'} previewState={c === 'Hover' ? 'hover' : c === 'Focus' ? 'focus' : undefined} /></div>}
    />
  ),
};

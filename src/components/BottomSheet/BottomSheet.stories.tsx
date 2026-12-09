import type { Meta, StoryObj } from '@storybook/react-vite';
import { BottomSheet } from './BottomSheet';
import { Radio } from '../Radio/Radio';
import { Button } from '../Button/Button';

const meta: Meta<typeof BottomSheet> = { title: 'Navigation et retours/Bottom sheet', component: BottomSheet, tags: ['autodocs'], parameters: { layout: 'padded' }, args: { title: 'Trier les annonces' } };
export default meta;
type Story = StoryObj<typeof BottomSheet>;

export const SortExample: Story = {
  render: (a) => (
    <div className="w-[390px]">
      <BottomSheet {...a} action={<Button size="lg">Appliquer</Button>}>
        <div role="radiogroup" aria-label="Tri" className="flex flex-col">
          <Radio name="tri" label="Pertinence" defaultChecked />
          <Radio name="tri" label="Prix croissant" />
          <Radio name="tri" label="Prix décroissant" />
          <Radio name="tri" label="Plus récentes" />
        </div>
      </BottomSheet>
    </div>
  ),
};

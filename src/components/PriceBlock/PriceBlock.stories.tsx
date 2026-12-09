import type { Meta, StoryObj } from '@storybook/react-vite';
import { PriceBlock } from './PriceBlock';

const meta: Meta<typeof PriceBlock> = { title: 'Immobilier/Price block', component: PriceBlock, tags: ['autodocs'], args: { type: 'vente', price: '450 000 €', detail: '6 250 €/m² · Honoraires à la charge du vendeur' }, argTypes: { type: { control: 'inline-radio', options: ['vente', 'location'] } } };
export default meta;
type Story = StoryObj<typeof PriceBlock>;

export const Playground: Story = {};
export const Both: Story = { render: () => <div className="flex flex-col gap-6"><PriceBlock price="450 000 €" detail="6 250 €/m² · Honoraires à la charge du vendeur" /><PriceBlock type="location" price="1 250 €" detail="Charges comprises : 90 € · Dépôt de garantie : 1 250 €" /></div> };

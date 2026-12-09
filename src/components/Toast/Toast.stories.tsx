import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast } from './Toast';

const meta: Meta<typeof Toast> = { title: 'Navigation et retours/Toast', component: Toast, tags: ['autodocs'], parameters: { layout: 'padded' }, args: { message: 'Annonce ajoutée aux favoris', actionLabel: 'Annuler' } };
export default meta;
type Story = StoryObj<typeof Toast>;

export const Playground: Story = { render: (a) => <div className="w-96"><Toast {...a} /></div> };

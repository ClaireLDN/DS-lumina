import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Modal } from './Modal';
import { Button } from '../Button/Button';

const actions = <><Button variant="outlined" size="lg">Annuler</Button><Button size="lg">Supprimer</Button></>;
const meta: Meta<typeof Modal> = { title: 'Navigation et retours/Modal', component: Modal, tags: ['autodocs'], parameters: { layout: 'padded' }, args: { title: 'Supprimer cette alerte ?', children: 'Vous ne recevrez plus les nouvelles annonces correspondant à cette recherche.', actions, inline: true } };
export default meta;
type Story = StoryObj<typeof Modal>;

export const Static: Story = {};
export const Interactive: Story = {
  args: { inline: false },
  render: (a) => {
    const [open, setOpen] = useState(false);
    return <><Button onClick={() => setOpen(true)}>Ouvrir la modale</Button><Modal {...a} open={open} onClose={() => setOpen(false)} /></>;
  },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert } from './Alert';

const meta: Meta<typeof Alert> = {
  title: 'Navigation et retours/Alert',
  component: Alert,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { tone: 'info', title: 'Bon à savoir', children: 'Les prix affichés incluent les honoraires d’agence.' },
  argTypes: { tone: { control: 'inline-radio', options: ['info', 'success', 'warning', 'error'] } },
};
export default meta;
type Story = StoryObj<typeof Alert>;

export const Playground: Story = { render: (a) => <div className="w-96"><Alert {...a} /></div> };
export const AllTones: Story = {
  render: () => (
    <div className="flex w-96 flex-col gap-4">
      <Alert tone="info" title="Bon à savoir" onClose={() => {}}>Les prix affichés incluent les honoraires d’agence.</Alert>
      <Alert tone="success" title="Message envoyé" onClose={() => {}}>L’agence vous répondra sous 24 h.</Alert>
      <Alert tone="warning" title="Alerte bientôt expirée" onClose={() => {}}>Renouvelez-la pour continuer à recevoir les annonces.</Alert>
      <Alert tone="error" title="Envoi impossible" onClose={() => {}}>Vérifiez votre connexion puis réessayez.</Alert>
    </div>
  ),
};

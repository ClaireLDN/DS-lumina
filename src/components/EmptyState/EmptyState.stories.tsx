import type { Meta, StoryObj } from '@storybook/react-vite';
import { EmptyState } from './EmptyState';

const meta: Meta<typeof EmptyState> = {
  title: 'Navigation et retours/Empty state',
  component: EmptyState,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { title: 'Aucune annonce trouvée', message: 'Élargissez votre zone de recherche ou modifiez vos filtres.', actionLabel: 'Modifier la recherche' },
};
export default meta;
type Story = StoryObj<typeof EmptyState>;

export const Playground: Story = { render: (a) => <div className="w-96"><EmptyState {...a} /></div> };
export const NoFavourites: Story = { render: (a) => <div className="w-96"><EmptyState {...a} icon="favorite" title="Aucun favori pour l’instant" message="Touchez le cœur d’une annonce pour la retrouver ici." actionLabel="Voir les annonces" /></div> };

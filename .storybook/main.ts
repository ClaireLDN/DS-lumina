import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  storySorts: [
    {
      order: [
        'Bienvenue',
        'Foundations', ['Tokens', 'Icons', 'Logo'],
        'Controls', ['Button', 'Icon button', 'Link', 'Text field', 'Textarea', 'Select', 'Checkbox', 'Radio', 'Toggle', 'Chip', 'Search bar', 'Segmented control', 'Range slider', 'Date picker'],
        'Navigation', ['Header', 'Footer', 'Bottom bar', 'Tabs', 'Breadcrumb', 'Pagination'],
        'Retours', ['Alert', 'Toast', 'Modal', 'Bottom sheet', 'Empty state', 'Skeleton', 'Spinner'],
        'Affichage', ['Badge', 'Avatar'],
        'Immobilier', ['Property card', 'Price block', 'Key facts', 'Photo gallery', 'Energy badge', 'DPE et GES label', 'Map pin', 'Map card', 'Filter panel', 'Saved search', 'Contact form'],
        'Exemples',
      ],
    },
  ],
  framework: '@storybook/react-vite',
};
export default config;

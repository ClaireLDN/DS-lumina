import type { Meta, StoryObj } from '@storybook/react-vite';
import { PhotoGallery } from './PhotoGallery';

const meta: Meta<typeof PhotoGallery> = { title: 'Immobilier/Photo gallery', component: PhotoGallery, tags: ['autodocs'], parameters: { layout: 'padded' }, args: { device: 'desktop' }, argTypes: { device: { control: 'inline-radio', options: ['desktop', 'mobile'] } } };
export default meta;
type Story = StoryObj<typeof PhotoGallery>;

export const Desktop: Story = {};
export const Mobile: Story = { args: { device: 'mobile' }, render: (a) => <div className="w-[390px]"><PhotoGallery {...a} /></div> };

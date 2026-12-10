import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

// MONIMMO monogram (same drawing as src/components/Logo) + design system name, shown top left of the sidebar.
const brandTitle = `
<span style="display:flex;align-items:center;gap:10px;text-align:left">
  <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true" style="flex:none">
    <rect width="40" height="40" rx="10" fill="#4652D1"/>
    <g transform="translate(6 6) scale(1.1667)" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 19.5V6l6.6 7.5 4.8-5.2" stroke="#FFFFFF"/>
      <circle cx="18" cy="6.2" r="2.7" stroke="#B7EBFD"/>
      <path d="M18 8.9V19.5M18 14.2H21.6M18 19.5H21.6" stroke="#B7EBFD"/>
    </g>
  </svg>
  <span style="display:flex;flex-direction:column;line-height:1.15">
    <span style="font-size:18px;font-weight:700;color:#141B2D">Lumina</span>
    <span style="font-size:12px;font-weight:600;color:#4652D1">Design system MONIMMO</span>
  </span>
</span>`;

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle,
    brandUrl: 'https://clairevibecode.netlify.app/lumina/',
    brandTarget: '_blank',
    colorPrimary: '#4652D1',
    colorSecondary: '#4652D1',
    appBg: '#F1EFFE',
    appContentBg: '#FFFFFF',
    appBorderColor: '#E1E1FD',
    textColor: '#141B2D',
    barSelectedColor: '#4652D1',
    fontBase: '"Manrope", "Manrope Variable", system-ui, sans-serif',
  }),
});

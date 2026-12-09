import type { Meta, StoryObj } from '@storybook/react-vite';
import { Header } from '../components/Header/Header';
import { Footer } from '../components/Footer/Footer';
import { BottomBar } from '../components/BottomBar/BottomBar';
import { Avatar } from '../components/Avatar/Avatar';
import { Tabs } from '../components/Tabs/Tabs';
import { TextField } from '../components/TextField/TextField';
import { Button } from '../components/Button/Button';
import { Toggle } from '../components/Toggle/Toggle';
import { SavedSearch } from '../components/SavedSearch/SavedSearch';
import { FilterPanel } from '../components/FilterPanel/FilterPanel';
import { PropertyCard } from '../components/PropertyCard/PropertyCard';
import { Pagination } from '../components/Pagination/Pagination';
import { Breadcrumb } from '../components/Breadcrumb/Breadcrumb';
import { PhotoGallery } from '../components/PhotoGallery/PhotoGallery';
import { PriceBlock } from '../components/PriceBlock/PriceBlock';
import { KeyFacts } from '../components/KeyFacts/KeyFacts';
import { EnergyLabel } from '../components/EnergyLabel/EnergyLabel';
import { ContactForm } from '../components/ContactForm/ContactForm';
import { Link } from '../components/Link/Link';
import { Checkbox } from '../components/Checkbox/Checkbox';

const meta: Meta = { title: 'Exemples/Pages', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

const tabs = [{ id: 'profil', label: 'Profil' }, { id: 'favoris', label: 'Favoris' }, { id: 'alertes', label: 'Alertes' }];
const listing = { price: '450 000 €', title: 'Appartement avec balcon', location: 'Chartrons, Bordeaux (33000)', rooms: '3 pièces', bedrooms: '2 ch.', surface: '72 m²', dpe: 'C', ges: 'B' } as const;
const searches = [
  { title: 'Appartement à Bordeaux', criteria: 'Achat · 3 pièces et + · Moins de 450 000 €' },
  { title: 'Maison à Mérignac', criteria: 'Achat · 4 pièces et + · Moins de 600 000 €' },
];

const AccountDesktop = () => (
  <div className="bg-bg-page">
    <Header device="desktop" />
    <main className="flex flex-col gap-6 px-20 py-16">
      <h1 className="type-h1 text-text-default">Mon compte</h1>
      <div className="flex gap-12">
        <aside className="flex w-80 shrink-0 flex-col gap-4">
          <Avatar size="lg" initials="CM" />
          <p className="type-title text-text-default">Camille Martin</p>
          <p className="type-body-sm text-text-muted">camille.martin@exemple.fr</p>
          <Link href="#">Se déconnecter</Link>
        </aside>
        <div className="flex flex-1 flex-col gap-8">
          <Tabs tabs={tabs} label="Mon compte" className="w-fit" />
          <h2 className="type-h3 text-text-default">Informations personnelles</h2>
          <div className="grid grid-cols-2 gap-4"><TextField label="Prénom" icon={null} defaultValue="Camille" /><TextField label="Nom" icon={null} defaultValue="Martin" /><TextField label="E-mail" icon="mail" defaultValue="camille.martin@exemple.fr" /><TextField label="Téléphone" icon="call" defaultValue="06 12 34 56 78" /></div>
          <div><Button>Enregistrer</Button></div>
          <h2 className="type-h3 text-text-default">Notifications</h2>
          <div><Toggle label="Alertes nouvelles annonces par e-mail" defaultChecked /><Toggle label="Conseils et actualités" /></div>
          <h2 className="type-h3 text-text-default">Recherches enregistrées</h2>
          <div className="flex flex-col gap-4">{searches.map((s) => <SavedSearch key={s.title} {...s} className="w-full" />)}</div>
        </div>
      </div>
    </main>
    <Footer device="desktop" />
  </div>
);

const AccountMobile = () => (
  <div className="mx-auto flex min-h-screen w-[390px] max-w-full flex-col bg-bg-page">
    <Header device="mobile" />
    <main className="flex flex-1 flex-col gap-6 px-4 py-6">
      <div className="flex items-center gap-4"><Avatar size="sm" initials="CM" /><div><p className="type-title text-text-default">Camille Martin</p><p className="type-body-sm text-text-muted">camille.martin@exemple.fr</p></div></div>
      <Tabs tabs={tabs} label="Mon compte" />
      <h2 className="type-h3 text-text-default">Informations personnelles</h2>
      <TextField label="Prénom" icon={null} defaultValue="Camille" /><TextField label="Nom" icon={null} defaultValue="Martin" /><TextField label="E-mail" icon="mail" defaultValue="camille.martin@exemple.fr" /><TextField label="Téléphone" icon="call" defaultValue="06 12 34 56 78" />
      <Button size="lg">Enregistrer</Button>
      <h2 className="type-h3 text-text-default">Notifications</h2>
      <Toggle label="Alertes nouvelles annonces" />
      <SavedSearch {...searches[0]} className="w-full" />
    </main>
    <BottomBar active="compte" />
  </div>
);

const ResultsDesktop = () => (
  <div className="bg-bg-page">
    <Header device="desktop" />
    <main className="flex flex-col gap-6 px-20 py-8">
      <Breadcrumb items={[{ label: 'Accueil', href: '#' }, { label: 'Acheter', href: '#' }, { label: 'Bordeaux' }]} />
      <h1 className="type-h2 text-text-default">248 biens à vendre à Bordeaux</h1>
      <div className="flex items-start gap-8">
        <FilterPanel />
        <div className="flex flex-1 flex-col gap-6">
          {[0, 1, 2].map((i) => <PropertyCard key={i} {...listing} layout="horizontal" status={i === 0 ? 'Nouveau' : undefined} className="w-full" />)}
          <Pagination pageCount={12} />
        </div>
      </div>
    </main>
    <Footer device="desktop" />
  </div>
);

const ResultsMobile = () => (
  <div className="mx-auto flex min-h-screen w-[390px] max-w-full flex-col bg-bg-page">
    <Header device="mobile" />
    <main className="flex flex-1 flex-col gap-4 px-4 py-6">
      <h1 className="type-h3 text-text-default">248 biens à vendre</h1>
      {[0, 1].map((i) => <PropertyCard key={i} {...listing} status={i === 0 ? 'Nouveau' : undefined} className="w-full" />)}
      <Pagination pageCount={12} />
    </main>
    <BottomBar active="recherche" />
  </div>
);

const Listing = () => (
  <div className="bg-bg-page">
    <Header device="desktop" />
    <main className="flex flex-col gap-6 px-20 py-8">
      <Breadcrumb items={[{ label: 'Accueil', href: '#' }, { label: 'Acheter', href: '#' }, { label: 'Bordeaux', href: '#' }, { label: 'Appartement avec balcon' }]} />
      <PhotoGallery />
      <div className="flex items-start gap-12">
        <div className="flex flex-1 flex-col gap-6">
          <PriceBlock price="450 000 €" detail="6 250 €/m² · Honoraires à la charge du vendeur" />
          <h1 className="type-h2 text-text-default">Appartement avec balcon</h1>
          <p className="type-body text-text-muted">Chartrons, Bordeaux (33000)</p>
          <KeyFacts />
          <div className="flex flex-wrap gap-8"><EnergyLabel type="DPE" classe="C" /><EnergyLabel type="GES" classe="B" /></div>
        </div>
        <ContactForm />
      </div>
    </main>
    <Footer device="desktop" />
  </div>
);

const LoginForm = (_props: { mobile?: boolean }) => (
  <form className="flex w-full flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
    <div className="flex flex-col gap-2">
      <h1 className="type-h1 text-text-default">Connexion</h1>
      <p className="type-body text-text-muted">Heureux de vous revoir. Connectez-vous pour retrouver vos favoris et vos alertes.</p>
    </div>
    <div className="flex flex-col gap-4">
      <TextField label="Adresse e-mail" icon="mail" type="email" autoComplete="email" placeholder="nom@exemple.fr" />
      <TextField label="Mot de passe" icon="visibility" type="password" autoComplete="current-password" placeholder="Saisissez votre mot de passe" />
    </div>
    <div className="flex items-center justify-between gap-4">
      <Checkbox label="Se souvenir de moi" />
      <Link href="#">Mot de passe oublié ?</Link>
    </div>
    <Button size="lg" type="submit" className="w-full">Se connecter</Button>
    <div className="flex items-center gap-4 text-text-muted" role="separator"><span className="h-px flex-1 bg-border-default" /><span className="type-body-sm">ou</span><span className="h-px flex-1 bg-border-default" /></div>
    <Button size="lg" variant="outlined" type="button" className="w-full">Continuer avec Google</Button>
    <p className="type-body flex items-center justify-center gap-1 text-text-muted">Pas encore de compte ?<Link href="#">Créer un compte</Link></p>
  </form>
);

const LoginDesktop = () => (
  <div className="bg-bg-page">
    <Header device="desktop" />
    <main className="flex min-h-[760px]">
      <section aria-label="Présentation" className="flex flex-1 flex-col justify-end gap-6 bg-bg-primary-faint p-16">
        <div className="h-[300px] rounded-xl bg-bg-muted" role="img" aria-label="Photo d’illustration (à venir)" />
        <h2 className="type-h1 text-text-default">Votre prochain chez-vous commence ici.</h2>
        <p className="type-body-lg text-text-muted">Retrouvez vos favoris, vos recherches enregistrées et vos alertes sur tous vos appareils.</p>
      </section>
      <section className="flex flex-1 items-center justify-center p-16"><div className="w-[440px]"><LoginForm /></div></section>
    </main>
    <Footer device="desktop" />
  </div>
);

const LoginMobile = () => (
  <div className="bg-bg-page">
    <Header device="mobile" />
    <main className="px-4 pb-12 pt-8"><LoginForm mobile /></main>
    <Footer device="mobile" />
  </div>
);


export const CompteDesktop: Story = { render: () => <AccountDesktop /> };
export const CompteMobile: Story = { render: () => <AccountMobile />, globals: { viewport: { value: 'mobile' } } };
export const ResultatsDesktop: Story = { render: () => <ResultsDesktop /> };
export const ResultatsMobile: Story = { render: () => <ResultsMobile />, globals: { viewport: { value: 'mobile' } } };
export const FicheAnnonce: Story = { render: () => <Listing /> };
export const ConnexionDesktop: Story = { render: () => <LoginDesktop /> };
export const ConnexionMobile: Story = { render: () => <LoginMobile />, globals: { viewport: { value: 'mobile' } } };

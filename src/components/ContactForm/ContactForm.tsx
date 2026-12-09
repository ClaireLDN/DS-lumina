import { useState, type FormEvent } from 'react';
import { Avatar } from '../Avatar/Avatar';
import { TextField } from '../TextField/TextField';
import { Textarea } from '../Textarea/Textarea';
import { Checkbox } from '../Checkbox/Checkbox';
import { Button } from '../Button/Button';
import { Alert } from '../Alert/Alert';
import { cn } from '../../lib/cn';

export interface ContactFormProps {
  agentName?: string;
  agency?: string;
  initials?: string;
  /** Force the confirmation state (documentation). */
  sent?: boolean;
  onSubmit?: () => void;
  className?: string;
}

export function ContactForm({ agentName = 'Camille Martin', agency = 'Agence des Quais', initials = 'CM', sent: sentProp, onSubmit, className }: ContactFormProps) {
  const [sentInner, setSent] = useState(false);
  const sent = sentProp ?? sentInner;
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); onSubmit?.(); };
  return (
    <form onSubmit={submit} className={cn('flex w-[400px] max-w-full flex-col gap-4 rounded-lg border border-border-default bg-bg-page p-6', className)}>
      {sent ? (
        <>
          <Alert tone="success" title="Message envoyé">{agentName} vous répondra rapidement.</Alert>
          <Button type="button" variant="outlined" size="lg" onClick={() => setSent(false)}>Envoyer un autre message</Button>
        </>
      ) : (
        <>
          <div className="flex items-center gap-3">
            <Avatar size="lg" initials={initials} />
            <div><p className="type-title text-text-default">{agentName}</p><p className="type-body-sm text-text-muted">{agency}</p></div>
          </div>
          <TextField label="Nom" icon={null} autoComplete="name" required />
          <TextField label="E-mail" icon="mail" type="email" autoComplete="email" required />
          <TextField label="Téléphone" icon="call" type="tel" autoComplete="tel" />
          <Textarea label="Message" defaultValue="Bonjour, je suis intéressé(e) par ce bien. Pouvez-vous me rappeler ?" />
          <Checkbox label="Je souhaite être rappelé(e)" />
          <Button type="submit" size="lg">Contacter l’agence</Button>
          <p className="type-caption text-text-muted">Vos données servent uniquement à traiter votre demande. Voir la politique de confidentialité.</p>
        </>
      )}
    </form>
  );
}

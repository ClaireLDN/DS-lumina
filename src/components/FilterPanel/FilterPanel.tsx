import { useState } from 'react';
import { SegmentedControl } from '../SegmentedControl/SegmentedControl';
import { Select } from '../Select/Select';
import { RangeSlider } from '../RangeSlider/RangeSlider';
import { Chip } from '../Chip/Chip';
import { Checkbox } from '../Checkbox/Checkbox';
import { Button } from '../Button/Button';
import { cn } from '../../lib/cn';

export interface FilterPanelProps { onApply?: () => void; onReset?: () => void; className?: string }

const types = [{ value: 'appartement', label: 'Appartement' }, { value: 'maison', label: 'Maison' }, { value: 'terrain', label: 'Terrain' }];
const rooms = ['1', '2', '3', '4+'];
const amenities = ['Balcon ou terrasse', 'Parking', 'Ascenseur'];

/** Search filters: transaction, type, budget, rooms and amenities. Uncontrolled demo wiring; lift state as needed. */
export function FilterPanel({ onApply, onReset, className }: FilterPanelProps) {
  const [room, setRoom] = useState('3');
  return (
    <form onSubmit={(e) => { e.preventDefault(); onApply?.(); }} className={cn('flex w-[360px] max-w-full flex-col gap-6 rounded-lg border border-border-default bg-bg-page p-6', className)}>
      <h2 className="type-h3 text-text-default">Filtres</h2>
      <SegmentedControl options={[{ value: 'acheter', label: 'Acheter' }, { value: 'louer', label: 'Louer' }]} />
      <Select label="Type de bien" options={types} defaultValue="appartement" />
      <RangeSlider label="Budget" min={50000} max={1000000} step={10000} defaultValue={[150000, 450000]} />
      <fieldset className="flex flex-col gap-2">
        <legend className="type-title mb-2 text-text-default">Nombre de pièces</legend>
        <div className="flex gap-2">{rooms.map((r) => <Chip key={r} selected={room === r} onClick={() => setRoom(r)}>{r}</Chip>)}</div>
      </fieldset>
      <fieldset className="flex flex-col">
        <legend className="type-title mb-1 text-text-default">Équipements</legend>
        {amenities.map((a, i) => <Checkbox key={a} label={a} defaultChecked={i === 0} />)}
      </fieldset>
      <Button type="submit" size="lg">Voir les résultats</Button>
      <Button type="button" variant="outlined" size="lg" onClick={onReset}>Réinitialiser</Button>
    </form>
  );
}

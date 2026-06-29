import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface TripFormProps {
  onSubmit: (pickup: string, dropoff: string) => void;
  submitting: boolean;
  error: string | null;
}

export default function TripForm({ onSubmit, submitting, error }: TripFormProps) {
  const [pickupAddress, setPickupAddress] = useState('');
  const [dropoffAddress, setDropoffAddress] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickupAddress.trim() || !dropoffAddress.trim()) return;
    onSubmit(pickupAddress, dropoffAddress);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Card className="rounded-2xl p-5 shadow-sm ring-0 flex flex-col gap-4" style={{ border: '1px solid #E2E8F0' }}>
        <p className="text-sm font-semibold" style={{ color: '#131832' }}>¿A dónde vas?</p>

        {/* Origen */}
        <div className="flex flex-col gap-1.5">
          <Label style={{ color: '#64748B', fontSize: '0.75rem' }}>Origen</Label>
          <div
            className="flex items-center gap-2 px-3 rounded-xl"
            style={{ border: '1.5px solid #E2E8F0' }}
          >
            <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: '#56D8EC' }} />
            <Input
              type="text"
              placeholder="¿Dónde te recogemos?"
              value={pickupAddress}
              onChange={(e) => setPickupAddress(e.target.value)}
              required
              className="border-0 focus-visible:ring-0 focus-visible:border-0 px-0 bg-transparent"
              style={{ color: '#131832' }}
            />
          </div>
        </div>

        {/* Destino */}
        <div className="flex flex-col gap-1.5">
          <Label style={{ color: '#64748B', fontSize: '0.75rem' }}>Destino</Label>
          <div
            className="flex items-center gap-2 px-3 rounded-xl"
            style={{ border: '1.5px solid #E2E8F0' }}
          >
            <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: '#82B4FD' }} />
            <Input
              type="text"
              placeholder="¿A dónde vas?"
              value={dropoffAddress}
              onChange={(e) => setDropoffAddress(e.target.value)}
              required
              className="border-0 focus-visible:ring-0 focus-visible:border-0 px-0 bg-transparent"
              style={{ color: '#131832' }}
            />
          </div>
        </div>

        {error && <p className="text-xs text-red-500">{error}</p>}

        <Button
          type="submit"
          disabled={submitting || !pickupAddress.trim() || !dropoffAddress.trim()}
          className="w-full h-11 rounded-full text-sm font-semibold"
          style={{ backgroundColor: '#131832', color: '#F5F7FF' }}
        >
          {submitting ? 'Creando viaje...' : 'Confirmar viaje'}
        </Button>
      </Card>
    </form>
  );
}

import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface RatingFormProps {
  onSubmit: (rating: number, comment: string) => void;
  submitting: boolean;
  error: string | null;
}

export default function RatingForm({ onSubmit, submitting, error }: RatingFormProps) {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    onSubmit(rating, comment);
  };

  return (
    <Card className="rounded-2xl p-5 shadow-sm ring-0 flex flex-col gap-4" style={{ border: '1px solid #E2E8F0' }}>
      <div>
        <p className="text-sm font-bold mb-0.5" style={{ color: '#131832' }}>Califica tu viaje</p>
        <p className="text-xs" style={{ color: '#94A3B8' }}>¿Cómo estuvo tu experiencia con el conductor?</p>
      </div>

      <div className="flex gap-2 justify-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <Button
            key={star}
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setRating(star)}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            className="text-4xl w-10 h-10 transition-transform hover:scale-110 hover:bg-transparent"
            style={{ color: star <= (hovered || rating) ? '#FBBF24' : '#E2E8F0' }}
          >
            ★
          </Button>
        ))}
      </div>

      {rating > 0 && (
        <p className="text-center text-xs font-medium" style={{ color: '#64748B' }}>
          {['', 'Muy malo', 'Malo', 'Regular', 'Bueno', 'Excelente'][rating]}
        </p>
      )}

      <div className="flex flex-col gap-1.5">
        <Label style={{ color: '#64748B', fontSize: '0.75rem' }}>
          Comentario <span style={{ color: '#94A3B8' }}>(opcional)</span>
        </Label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="¿Algo que quieras destacar?"
          rows={3}
          className="w-full text-sm px-3 py-2.5 rounded-xl outline-none resize-none"
          style={{ border: '1.5px solid #E2E8F0', color: '#131832' }}
        />
      </div>

      {error && <p className="text-xs text-red-500">{error}</p>}

      <Button
        type="submit"
        onClick={handleSubmit}
        disabled={submitting || rating === 0}
        className="w-full h-11 rounded-full text-sm font-semibold"
        style={{ backgroundColor: '#131832', color: '#F5F7FF' }}
      >
        {submitting ? 'Enviando...' : 'Enviar calificación'}
      </Button>
    </Card>
  );
}

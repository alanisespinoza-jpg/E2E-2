import type { Role } from '../../../types';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface RoleSelectorProps {
  value: Role;
  onChange: (role: Role) => void;
}

export default function RoleSelector({ value, onChange }: RoleSelectorProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-gray-700">Rol</Label>
      <Select value={value} onValueChange={(v) => onChange(v as Role)}>
        <SelectTrigger className="w-full bg-slate-50 border-slate-200 focus:ring-[#56D8EC]/50 focus:border-[#56D8EC]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="PASSENGER">Pasajero</SelectItem>
          <SelectItem value="DRIVER">Conductor</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

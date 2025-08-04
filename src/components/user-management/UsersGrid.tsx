// components/user-management/UsersGrid.tsx
import { User } from './types';
import { DoctorCard } from '../cards/DoctorCard';
import { ReceptionistCard } from '../cards/ReceptionistCard';

interface UsersGridProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

export function UsersGrid({ users, onEdit, onDelete }: UsersGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {users.map((user) => (
        user.role === 'DOCTOR' ? (
          <DoctorCard 
            key={user.id} 
            doctor={user} 
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ) : (
          <ReceptionistCard 
            key={user.id} 
            receptionist={user} 
            onEdit={onEdit}
            onDelete={onDelete}
          />
        )
      ))}
    </div>
  );
}
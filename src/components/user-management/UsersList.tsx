// components/user-management/UsersList.tsx
import { Loader2 } from "lucide-react"
import { UsersTable } from './UsersTable';
import { UsersGrid } from './UsersGrid';
import { User } from './types';

interface UsersListProps {
  users: User[];
  isLoading: boolean;
  filteredRole: string;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  viewMode?: 'table' | 'grid';
}

export function UsersList({ 
  users, 
  isLoading, 
  filteredRole, 
  onEdit, 
  onDelete,
  viewMode = 'table'
}: UsersListProps) {
  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
      </div>
    );
  }

  if (users.length > 0) {
    return viewMode === 'table' 
      ? <UsersTable users={users} onEdit={onEdit} onDelete={onDelete} />
      : <UsersGrid users={users} onEdit={onEdit} onDelete={onDelete} />;
  }

  if (filteredRole) {
    return (
      <div className="text-center py-12 text-gray-500">
        No {filteredRole === 'doctors' ? 'doctors' : 'receptionists'} found
      </div>
    );
  }

  return (
    <div className="text-center py-12 text-gray-500">
      Select a filter to view users
    </div>
  );
}
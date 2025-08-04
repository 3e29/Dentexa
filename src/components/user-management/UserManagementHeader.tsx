// components/user-management/UserManagementHeader.tsx
import { Button } from "@/components/ui/button"
import { UserPlus } from "lucide-react"
import { UserFilter } from './UserFilter';

interface UserManagementHeaderProps {
  filteredRole: string;
  onFilterChange: (value: string) => void;
  onAddUserClick: () => void;
}

export function UserManagementHeader({ 
  filteredRole, 
  onFilterChange, 
  onAddUserClick 
}: UserManagementHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-bold">User Management</h1>
      <div className="flex gap-3">
        <UserFilter value={filteredRole} onChange={onFilterChange} />
        <Button 
          onClick={onAddUserClick}
          className="flex items-center gap-2"
        >
          <UserPlus className="h-4 w-4" />
          Add User
        </Button>
      </div>
    </div>
  );
}
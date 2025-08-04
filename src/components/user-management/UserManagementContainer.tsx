// components/user-management/UserManagementContainer.tsx
import { useState } from 'react';
import { UserManagementHeader } from './UserManagementHeader';
import { UsersList } from './UsersList';
import { AddUserDialog } from './AddUserDialog';
import { EditUserDialog } from './EditUserDialog';
import { DeleteUserDialog } from './DeleteUserDialog';
import { User, UserRole } from './types';

export function UserManagementContainer() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredRole, setFilteredRole] = useState<UserRole | ''>('');
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);

  // Fetch users based on filter
  const fetchUsers = async (role: UserRole) => {
    setIsLoadingUsers(true);
    try {
      const response = await fetch(`http://localhost:3000/api/v0/users/${role}`, {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setUsers(data.users || data || []);
      } else {
        console.error('Failed to fetch users');
        setUsers([]);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      setUsers([]);
    } finally {
      setIsLoadingUsers(false);
    }
  };

  // Handle filter change
  const handleFilterChange = (value: string) => {
    setFilteredRole(value as UserRole);
    if (value) {
      fetchUsers(value as UserRole);
    }
  };

  // Handle successful user addition/update/deletion
  const handleUserModified = () => {
    // Refresh the users list if there's an active filter
    if (filteredRole) {
      fetchUsers(filteredRole);
    }
  };

  // Handle edit user
  const handleEditUser = (user: User) => {
    setEditingUser(user);
  };

  // Handle delete user
  const handleDeleteUser = (user: User) => {
    setDeletingUser(user);
  };

  return (
    <div className="px-4 lg:px-6">
      <UserManagementHeader
        filteredRole={filteredRole}
        onFilterChange={handleFilterChange}
        onAddUserClick={() => setIsAddUserOpen(true)}
      />
      
      <UsersList
        users={users}
        isLoading={isLoadingUsers}
        filteredRole={filteredRole}
        onEdit={handleEditUser}
        onDelete={handleDeleteUser}
      />

      <AddUserDialog
        open={isAddUserOpen}
        onOpenChange={setIsAddUserOpen}
        onSuccess={handleUserModified}
      />

      <EditUserDialog
        open={!!editingUser}
        onOpenChange={(open) => !open && setEditingUser(null)}
        onSuccess={handleUserModified}
        user={editingUser}
      />

      <DeleteUserDialog
        open={!!deletingUser}
        onOpenChange={(open) => !open && setDeletingUser(null)}
        onSuccess={handleUserModified}
        user={deletingUser}
      />
    </div>
  );
}
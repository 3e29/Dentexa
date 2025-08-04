// components/user-management/EditUserDialog.tsx
import { useState, useEffect } from 'react';
import { Modal } from "@/components/ui/modal"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface EditUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
  user: {
    id: string;
    firstName: string;
    middlename?: string | null;
    lastName: string;
    email: string;
    role: 'DOCTOR' | 'RECEPTION';
    department?: string;
    permissions?: number;
  } | null;
}

export function EditUserDialog({ open, onOpenChange, onSuccess, user }: EditUserDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    middlename: '',
    lastName: '',
    email: '',
    password: '',
    department: '',
    permissions: 1
  });

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName,
        middlename: user.middlename || '',
        lastName: user.lastName,
        email: user.email,
        password: '', // Don't pre-fill password
        department: user.department || '',
        permissions: user.permissions || 1
      });
    }
  }, [user]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'permissions' ? parseInt(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsSubmitting(true);

    // Build payload with only non-empty fields
    const userPayload: any = {};
    if (formData.firstName) userPayload.firstName = formData.firstName;
    if (formData.middlename) userPayload.middlename = formData.middlename;
    if (formData.lastName) userPayload.lastName = formData.lastName;
    if (formData.email) userPayload.email = formData.email;
    if (formData.password) userPayload.password = formData.password;

    const roleData: any = {};
    if (user.role === 'DOCTOR' && formData.department) {
      roleData.department = formData.department;
    } else if (user.role === 'RECEPTION' && formData.permissions) {
      roleData.permissions = formData.permissions;
    }

    const payload = {
      user: Object.keys(userPayload).length > 0 ? userPayload : undefined,
      roleData: Object.keys(roleData).length > 0 ? roleData : undefined,
      role: user.role
    };

    try {
      const response = await fetch(`http://localhost:3000/api/v0/users/${user.id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        onOpenChange(false);
        onSuccess();
      } else {
        const error = await response.json();
        alert(error.message || 'Failed to update user');
      }
    } catch (error) {
      console.error('Error updating user:', error);
      alert('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) return null;

  return (
    <Modal 
      open={open} 
      onClose={() => onOpenChange(false)}
      title={`Edit ${user.role === 'DOCTOR' ? 'Doctor' : 'Receptionist'}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="middlename">Middle Name</Label>
            <Input
              id="middlename"
              name="middlename"
              value={formData.middlename}
              onChange={handleInputChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">New Password (leave empty to keep current)</Label>
            <Input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Enter new password"
            />
          </div>

          {user.role === 'DOCTOR' && (
            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <Input
                id="department"
                name="department"
                value={formData.department}
                onChange={handleInputChange}
              />
            </div>
          )}

          {user.role === 'RECEPTION' && (
            <div className="space-y-2">
              <Label htmlFor="permissions">Permission Level</Label>
              <select
                id="permissions"
                name="permissions"
                value={formData.permissions}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value={1}>Basic (Level 1)</option>
                <option value={2}>Standard (Level 2)</option>
                <option value={3}>Advanced (Level 3)</option>
              </select>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Updating...
              </>
            ) : (
              'Update User'
            )}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
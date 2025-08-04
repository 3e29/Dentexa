// components/user-management/AddUserDialog.tsx
import { useState } from 'react';
import { Modal } from "@/components/ui/modal"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { UserForm } from './UserForm';

interface AddUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export interface UserFormData {
  firstName: string;
  middlename: string;
  lastName: string;
  email: string;
  password: string;
}

export function AddUserDialog({ open, onOpenChange, onSuccess }: AddUserDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedUserType, setSelectedUserType] = useState<'DOCTOR' | 'RECEPTION'>('DOCTOR');
  const [formData, setFormData] = useState<UserFormData>({
    firstName: '',
    middlename: '',
    lastName: '',
    email: '',
    password: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      user: {
        firstName: formData.firstName,
        middlename: formData.middlename || null,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password
      },
      roleData: {},
      role: selectedUserType
    };

    try {
      const response = await fetch('http://localhost:3000/api/v0/users', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        // Reset form
        setFormData({
          firstName: '',
          middlename: '',
          lastName: '',
          email: '',
          password: ''
        });
        onOpenChange(false);
        onSuccess();
      } else {
        const error = await response.json();
        console.error('Failed to add user:', error);
        alert(error.message || 'Failed to add user');
      }
    } catch (error) {
      console.error('Error adding user:', error);
      alert('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal 
      open={open} 
      onClose={() => onOpenChange(false)}
      title="Add New User"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <UserForm
          formData={formData}
          setFormData={setFormData}
          selectedUserType={selectedUserType}
          setSelectedUserType={setSelectedUserType}
        />
        
        {/* Submit Buttons */}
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
                Adding...
              </>
            ) : (
              'Add User'
            )}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
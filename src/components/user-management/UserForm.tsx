// components/user-management/UserForm.tsx
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { UserFormData } from './AddUserDialog';

interface UserFormProps {
  formData: UserFormData;
  setFormData: (data: UserFormData) => void;
  selectedUserType: 'DOCTOR' | 'RECEPTION';
  setSelectedUserType: (type: 'DOCTOR' | 'RECEPTION') => void;
}

export function UserForm({ 
  formData, 
  setFormData, 
  selectedUserType, 
  setSelectedUserType 
}: UserFormProps) {
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      {/* User Type Selector */}
      <div className="space-y-2">
        <Label>User Type</Label>
        <Select 
          value={selectedUserType} 
          onValueChange={(value) => setSelectedUserType(value as 'DOCTOR' | 'RECEPTION')}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="DOCTOR">Doctor</SelectItem>
            <SelectItem value="RECEPTION">Receptionist</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Form Fields */}
      <div className="grid gap-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">First Name*</Label>
            <Input
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName">Last Name*</Label>
            <Input
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              required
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
          <Label htmlFor="email">Email*</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password*</Label>
          <Input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleInputChange}
            required
            minLength={6}
          />
        </div>
      </div>
    </>
  );
}
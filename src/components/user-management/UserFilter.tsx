// components/user-management/UserFilter.tsx
import { 
    Select, 
    SelectContent, 
    SelectItem, 
    SelectTrigger, 
    SelectValue 
  } from "@/components/ui/select"
  import { Filter } from "lucide-react"
  
  interface UserFilterProps {
    value: string;
    onChange: (value: string) => void;
  }
  
  export function UserFilter({ value, onChange }: UserFilterProps) {
    return (
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-[180px]">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            <SelectValue placeholder="Filter users" />
          </div>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="doctors">Doctors</SelectItem>
          <SelectItem value="receptions">Receptionists</SelectItem>
        </SelectContent>
      </Select>
    );
  }
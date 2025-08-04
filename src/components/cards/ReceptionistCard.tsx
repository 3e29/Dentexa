// components/user-management/ReceptionistCard.tsx
'use client';
import { Users, Pencil, Trash2 } from 'lucide-react';
import { User } from '../user-management/types';

interface ReceptionistCardProps {
  receptionist: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

export function ReceptionistCard({ receptionist, onEdit, onDelete }: ReceptionistCardProps) {
  // Helper function to get permission level info
  const getPermissionInfo = (permissions: number) => {
    switch (permissions) {
      case 1:
        return { level: 'Basic', color: 'bg-yellow-100 text-yellow-800' };
      case 2:
        return { level: 'Standard', color: 'bg-green-100 text-green-800' };
      case 3:
        return { level: 'Advanced', color: 'bg-blue-100 text-blue-800' };
      default:
        return { level: 'Unknown', color: 'bg-gray-100 text-gray-800' };
    }
  };

  const permissionInfo = getPermissionInfo(receptionist.permissions || 1);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="bg-purple-100 p-3 rounded-full">
            <Users className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {receptionist.firstName} {receptionist.lastName}
            </h3>
            <p className="text-sm text-gray-500">{receptionist.email}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">ID</p>
          <p className="text-lg font-semibold text-gray-900">#{receptionist.receptionId || receptionist.id}</p>
        </div>
      </div>

      {/* Badges */}
      <div className="flex items-center space-x-2 mb-4">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
          {receptionist.role}
        </span>
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${permissionInfo.color}`}>
          {permissionInfo.level}
        </span>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div>
          <p className="text-sm text-gray-600">Permission Level</p>
          <p className="font-medium text-gray-900">{permissionInfo.level} (Level {receptionist.permissions || 1})</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(receptionist)}
            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            title="Edit receptionist"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(receptionist)}
            className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
            title="Delete receptionist"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
// components/user-management/DoctorCard.tsx
'use client';
import { User as UserIcon, Pencil, Trash2 } from 'lucide-react';
import { User } from '../user-management/types';

interface DoctorCardProps {
  doctor: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

export function DoctorCard({ doctor, onEdit, onDelete }: DoctorCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <UserIcon className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Dr. {doctor.firstName} {doctor.lastName}
            </h3>
            <p className="text-sm text-gray-500">{doctor.email}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">ID</p>
          <p className="text-lg font-semibold text-gray-900">#{doctor.doctorId || doctor.id}</p>
        </div>
      </div>

      {/* Badges */}
      <div className="flex items-center space-x-2 mb-4">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          {doctor.role}
        </span>
        {doctor.department && (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            {doctor.department}
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div>
          <p className="text-sm text-gray-600">Department</p>
          <p className="font-medium text-gray-900">{doctor.department || 'Not specified'}</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(doctor)}
            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            title="Edit doctor"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(doctor)}
            className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
            title="Delete doctor"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
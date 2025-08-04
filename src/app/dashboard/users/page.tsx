// pages/UserManagementPage.tsx
'use client';
import { useState, useEffect } from 'react';
import { UsersIcon } from '@heroicons/react/24/outline';
import DoctorCard from '@/components/cards/DoctorCard';
import ReceptionistCard from '@/components/cards/ReceptionistCard';
import { verifyAuth, withAuthVerification } from '../../../../utlis/authVerify';

// User interfaces
interface DoctorUser {
  doctorId: number;
  department: string;
  role: 'DOCTOR';
  firstName: string;
  lastName: string;
  email: string;
}

interface ReceptionistUser {
  receptionId: number;
  permissions: number;
  role: 'RECEPTION';
  firstName: string;
  lastName: string;
  email: string;
}

type User = DoctorUser | ReceptionistUser;

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch users from API
  const fetchUsers = async (): Promise<User[]> => {
    const response = await fetch('http://localhost:3000/api/v0/users', {
      method: 'GET',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch users: ${response.status}`);
    }

    return response.json();
  };

  // Load users with authentication verification
  const loadUsers = async () => {
    setLoading(true);
    setError(null);

    try {
      // First verify authentication
      const authResult = await verifyAuth();
      if (!authResult.isValid) {
        window.location.href = '/login';
        return;
      }

      // Then fetch users
      const usersData = await fetchUsers();
      setUsers(usersData);
    } catch (err: any) {
      console.error('Failed to load users:', err);
      setError(err.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  // Handle card actions with auth verification
  const handleViewProfile = async (id: number, type: 'doctor' | 'receptionist') => {
    await withAuthVerification(() => {
      console.log(`View ${type} profile:`, id);
      // Add your view profile logic here
    });
  };

  const handleEdit = async (id: number, type: 'doctor' | 'receptionist') => {
    await withAuthVerification(() => {
      console.log(`Edit ${type}:`, id);
      // Add your edit logic here
    });
  };

  // Load users on component mount
  useEffect(() => {
    loadUsers();
  }, []);

  // Separate users by role
  const doctors = users.filter((user): user is DoctorUser => user.role === 'DOCTOR');
  const receptionists = users.filter((user): user is ReceptionistUser => user.role === 'RECEPTION');

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center space-x-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="text-gray-600">Loading users...</span>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-sm border border-red-200 p-6 max-w-md w-full">
          <div className="flex items-center space-x-3">
            <div className="bg-red-100 p-2 rounded-full">
              <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Error</h3>
              <p className="text-sm text-gray-600">{error}</p>
            </div>
          </div>
          <button
            onClick={loadUsers}
            className="mt-4 w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <UsersIcon className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          </div>
          <p className="text-gray-600">Manage doctors and receptionists in your healthcare system</p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{doctors.length}</p>
              <p className="text-sm text-gray-600">Doctors</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">{receptionists.length}</p>
              <p className="text-sm text-gray-600">Receptionists</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{users.length}</p>
              <p className="text-sm text-gray-600">Total Users</p>
            </div>
          </div>
        </div>

        {/* Doctors Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Doctors ({doctors.length})</h2>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Add Doctor
            </button>
          </div>
          
          {doctors.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {doctors.map((doctor) => (
                <DoctorCard
                  key={doctor.doctorId}
                  doctor={doctor}
                  onEdit={(id) => handleEdit(id, 'doctor')}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-8 text-center">
              <p className="text-gray-500">No doctors found</p>
            </div>
          )}
        </div>

        {/* Receptionists Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Receptionists ({receptionists.length})</h2>
            <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
              Add Receptionist
            </button>
          </div>
          
          {receptionists.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {receptionists.map((receptionist) => (
                <ReceptionistCard
                  key={receptionist.receptionId}
                  receptionist={receptionist}
                  onEdit={(id) => handleEdit(id, 'receptionist')}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-8 text-center">
              <p className="text-gray-500">No receptionists found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
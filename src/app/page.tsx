'use client';

import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Train, TrainInput } from '../lib/types';
import * as api from '../lib/api';
import { TrainTable } from '../components/TrainTable';
import { TrainFormModal } from '../components/TrainFormModal';

export default function HomePage() {
  const { user, token } = useAuth();
  const [trains, setTrains] = useState<Train[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Train | null>(null);

  const loadTrains = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setTrains(await api.getTrains());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load trains');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTrains();
  }, [loadTrains]);

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (train: Train) => {
    setEditing(train);
    setModalOpen(true);
  };

  const handleSubmit = async (input: TrainInput) => {
    if (!token) {
      return;
    }
    if (editing) {
      await api.updateTrain(editing.id, input, token);
    } else {
      await api.createTrain(input, token);
    }
    setModalOpen(false);
    await loadTrains();
  };

  const handleDelete = async (train: Train) => {
    if (!token) {
      return;
    }
    if (!window.confirm(`Delete train ${train.trainNumber}?`)) {
      return;
    }
    try {
      await api.deleteTrain(train.id, token);
      await loadTrains();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete train');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Train schedule</h1>
          <p className="text-sm text-slate-500">
            {user
              ? `Signed in as ${user.role}`
              : 'Viewing as guest (read-only)'}
          </p>
        </div>
        {user && (
          <button
            onClick={openCreate}
            className="rounded-md bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-700"
          >
            Add train
          </button>
        )}
      </div>

      {error && (
        <div className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-slate-500">Loading...</p>
      ) : (
        <TrainTable
          trains={trains}
          canEdit={Boolean(user)}
          canDelete={user?.role === 'admin'}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      )}

      {modalOpen && (
        <TrainFormModal
          initialTrain={editing}
          onClose={() => setModalOpen(false)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}

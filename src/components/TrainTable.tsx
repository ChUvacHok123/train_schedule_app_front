'use client';

import { Train } from '../lib/types';
import { formatDateTime } from '../lib/datetime';

interface TrainTableProps {
  trains: Train[];
  canEdit: boolean;
  canDelete: boolean;
  onEdit: (train: Train) => void;
  onDelete: (train: Train) => void;
}

export function TrainTable({
  trains,
  canEdit,
  canDelete,
  onEdit,
  onDelete,
}: TrainTableProps) {
  if (trains.length === 0) {
    return <p className="text-sm text-slate-500">No trains yet.</p>;
  }

  const showActions = canEdit || canDelete;

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50 text-left text-slate-500">
          <tr>
            <th className="px-4 py-3 font-medium">Train №</th>
            <th className="px-4 py-3 font-medium">Direction</th>
            <th className="px-4 py-3 font-medium">Departure</th>
            <th className="px-4 py-3 font-medium">Arrival</th>
            <th className="px-4 py-3 font-medium">Station</th>
            {showActions && <th className="px-4 py-3" />}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {trains.map((train) => (
            <tr key={train.id}>
              <td className="px-4 py-3 font-medium">{train.trainNumber}</td>
              <td className="px-4 py-3">
                {train.departureStation} → {train.arrivalStation}
              </td>
              <td className="px-4 py-3">{formatDateTime(train.departureTime)}</td>
              <td className="px-4 py-3">{formatDateTime(train.arrivalTime)}</td>
              <td className="px-4 py-3">{train.departureStation}</td>
              {showActions && (
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    {canEdit && (
                      <button
                        onClick={() => onEdit(train)}
                        className="rounded-md border border-slate-300 px-3 py-1.5 hover:bg-slate-100"
                      >
                        Edit
                      </button>
                    )}
                    {canDelete && (
                      <button
                        onClick={() => onDelete(train)}
                        className="rounded-md border border-red-300 px-3 py-1.5 text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

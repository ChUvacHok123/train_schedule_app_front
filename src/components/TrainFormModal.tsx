'use client';

import { FormEvent, ReactNode, useState } from 'react';
import { Train, TrainInput } from '../lib/types';
import { STATIONS } from '../lib/stations';
import { toInputValue, toIso } from '../lib/datetime';

interface TrainFormModalProps {
  initialTrain: Train | null;
  onClose: () => void;
  onSubmit: (input: TrainInput) => Promise<void>;
}

export function TrainFormModal({
  initialTrain,
  onClose,
  onSubmit,
}: TrainFormModalProps) {
  const [trainNumber, setTrainNumber] = useState(
    initialTrain?.trainNumber ?? '',
  );
  const [departureStation, setDepartureStation] = useState(
    initialTrain?.departureStation ?? STATIONS[0],
  );
  const [arrivalStation, setArrivalStation] = useState(
    initialTrain?.arrivalStation ?? STATIONS[1],
  );
  const [departureTime, setDepartureTime] = useState(
    initialTrain ? toInputValue(initialTrain.departureTime) : '',
  );
  const [arrivalTime, setArrivalTime] = useState(
    initialTrain ? toInputValue(initialTrain.arrivalTime) : '',
  );
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    if (departureStation === arrivalStation) {
      setError('Departure and arrival stations must be different');
      return;
    }
    if (!departureTime || !arrivalTime) {
      setError('Please choose departure and arrival time');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        trainNumber: trainNumber.trim(),
        departureStation,
        arrivalStation,
        departureTime: toIso(departureTime),
        arrivalTime: toIso(arrivalTime),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save train');
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
        <h2 className="mb-4 text-lg font-semibold">
          {initialTrain ? 'Edit train' : 'Add train'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Field label="Train number">
            <input
              value={trainNumber}
              onChange={(event) => setTrainNumber(event.target.value)}
              required
              placeholder="e.g. IC-741"
              className="input"
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="From">
              <select
                value={departureStation}
                onChange={(event) => setDepartureStation(event.target.value)}
                className="input"
              >
                {STATIONS.map((station) => (
                  <option key={station} value={station}>
                    {station}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="To">
              <select
                value={arrivalStation}
                onChange={(event) => setArrivalStation(event.target.value)}
                className="input"
              >
                {STATIONS.map((station) => (
                  <option key={station} value={station}>
                    {station}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field label="Departure time">
            <input
              type="datetime-local"
              value={departureTime}
              onChange={(event) => setDepartureTime(event.target.value)}
              required
              className="input"
            />
          </Field>
          <Field label="Arrival time">
            <input
              type="datetime-local"
              value={arrivalTime}
              onChange={(event) => setArrivalTime(event.target.value)}
              required
              className="input"
            />
          </Field>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-md bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-700 disabled:opacity-50"
            >
              {submitting ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-600">
        {label}
      </span>
      {children}
    </label>
  );
}

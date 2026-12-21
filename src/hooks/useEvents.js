import { useEffect, useState } from 'react';
import { getEventById, getEvents } from '../services/eventsService';

export function useEvents() {
  const [state, setState] = useState({ events: [], loading: true, error: null });

  useEffect(() => {
    let cancelled = false;
    getEvents()
      .then((events) => {
        if (!cancelled) setState({ events, loading: false, error: null });
      })
      .catch((error) => {
        if (!cancelled) setState({ events: [], loading: false, error });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}

export function useEvent(id) {
  const [state, setState] = useState({ id: null, event: null, error: null });

  useEffect(() => {
    let cancelled = false;
    getEventById(id)
      .then((event) => {
        if (!cancelled) setState({ id, event, error: null });
      })
      .catch((error) => {
        if (!cancelled) setState({ id, event: null, error });
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const loading = state.id !== id;
  return { event: loading ? null : state.event, loading, error: loading ? null : state.error };
}
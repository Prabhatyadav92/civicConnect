import { useEffect, useState } from 'react';
import { api } from './api.js';

let cache = null;
let inflight = null;

function fetchMeta() {
  if (cache) return Promise.resolve(cache);
  if (!inflight) {
    inflight = api
      .meta()
      .then((m) => {
        cache = m;
        return m;
      })
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

export function useMeta() {
  const [meta, setMeta] = useState(cache);
  const [metaError, setMetaError] = useState('');

  useEffect(() => {
    if (cache) return;
    let active = true;
    fetchMeta()
      .then((m) => {
        if (active) setMeta(m);
      })
      .catch((e) => {
        if (active) setMetaError(e.message);
      });
    return () => {
      active = false;
    };
  }, []);

  const categoryLabel = (id) => meta?.categories.find((c) => c.id === id)?.label ?? id;
  const statusLabel = (id) => meta?.statuses.find((s) => s.id === id)?.label ?? id;
  return { meta, metaError, categoryLabel, statusLabel };
}

export const STATUS_STYLE = {
  submitted: { text: 'text-steel', bg: 'bg-[#E6EAF0]', dot: 'bg-steel' },
  assigned: { text: 'text-sky', bg: 'bg-[#E2ECF8]', dot: 'bg-sky' },
  in_progress: { text: 'text-signal-deep', bg: 'bg-[#FFF1C2]', dot: 'bg-signal' },
  resolved: { text: 'text-teal', bg: 'bg-[#DDF1EB]', dot: 'bg-teal' },
  rejected: { text: 'text-brick', bg: 'bg-[#F8E1DD]', dot: 'bg-brick' },
};

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

export const formatDateTime = (iso) =>
  new Date(iso).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });

export function timeAgo(iso) {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 60) return `${Math.max(mins, 1)} min ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 48) return `${hrs} hr ago`;
  return `${Math.round(hrs / 24)} days ago`;
}

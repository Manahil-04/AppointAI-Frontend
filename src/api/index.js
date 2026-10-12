// Thin, toast-free API functions for the redesigned pages. They reuse the
// shared axios instance (auth header + token refresh) and unwrap `data`.
import { apiDelete, apiGet, apiPost, apiPut } from '../config/axiosIntance';

const unwrap = (res) => {
  if (!res?.success) throw new Error(res?.message || 'Request failed');
  return res.data;
};

export const callsApi = {
  list: () => apiGet('/protected/calls/').then(unwrap),
  byAgent: (agent) => apiGet(`/protected/calls/agent/${encodeURIComponent(agent)}`).then(unwrap),
  avgDurationByAgent: (agent) =>
    apiGet(`/protected/calls/avg-duration/${encodeURIComponent(agent)}`).then(unwrap),
};

export const agentsApi = {
  list: () => apiGet('/protected/agents').then(unwrap),
  get: (id) => apiGet(`/protected/agents/${id}`).then(unwrap),
  create: (body) => apiPost('/protected/agents', body).then(unwrap),
  update: (id, body) => apiPut(`/protected/agents/${id}`, body).then(unwrap),
  remove: (id) => apiDelete(`/protected/agents/${id}`).then(unwrap),
  duplicate: (id) => apiPost(`/protected/agents/${id}/duplicate`, {}).then(unwrap),
};

export const assistanceApi = {
  list: () => apiGet('/protected/assistance-requests').then(unwrap),
  create: (body) => apiPost('/protected/assistance-requests', body).then(unwrap),
};

export const usersApi = {
  update: (id, body) => apiPut(`/protected/users/${id}`, body).then(unwrap),
};

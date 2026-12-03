export const CONTRACT_PATTERNS = {
  COORDINATION_GET_SUMMARY: 'contracts.coordination.get_summary',
  SERVICES_CHECK_HEALTH: 'contracts.services.check_health',
  CONTRACT_CREATED: 'contracts.created',
  CONTRACT_ESTADO_UPDATED: 'contracts.estado.updated',
} as const;

export type ContractPatternKey = keyof typeof CONTRACT_PATTERNS;
export type ContractPatternValue = (typeof CONTRACT_PATTERNS)[ContractPatternKey];

export const LINKABLE_SERVICES = [
  'empleados',
  'clientes',
  'productos',
  'comandas',
  'compras',
  'eventos',
] as const;

export type LinkableService = (typeof LINKABLE_SERVICES)[number];
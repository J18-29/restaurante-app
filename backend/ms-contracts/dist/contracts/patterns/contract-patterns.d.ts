export declare const CONTRACT_PATTERNS: {
    readonly COORDINATION_GET_SUMMARY: "contracts.coordination.get_summary";
    readonly SERVICES_CHECK_HEALTH: "contracts.services.check_health";
    readonly CONTRACT_CREATED: "contracts.created";
    readonly CONTRACT_ESTADO_UPDATED: "contracts.estado.updated";
};
export type ContractPatternKey = keyof typeof CONTRACT_PATTERNS;
export type ContractPatternValue = (typeof CONTRACT_PATTERNS)[ContractPatternKey];
export declare const LINKABLE_SERVICES: readonly ["empleados", "clientes", "productos", "comandas", "compras", "eventos"];
export type LinkableService = (typeof LINKABLE_SERVICES)[number];

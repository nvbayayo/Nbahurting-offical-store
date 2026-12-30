export type GameSlug = "mobile-legends" | "free-fire" | "bgmi" | "clash-of-clans";

export type PlayerVerification = {
  verified: boolean;
  nickname?: string;
};

export type SupplierOrder = {
  supplierOrderId: string;
  status: "processing" | "delivered" | "failed";
};

export interface TopupSupplier {
  verifyPlayer(input: { game: GameSlug; playerId: string; serverId?: string }): Promise<PlayerVerification>;
  submitTopup(input: { orderId: string; productId: string; playerId: string; serverId?: string }): Promise<SupplierOrder>;
  getOrderStatus(supplierOrderId: string): Promise<SupplierOrder>;
}

export function getSupplier(): TopupSupplier | null {
  // Deliberately disabled. Do not create a fake provider or simulate delivery.
  if (!process.env.TOPUP_PROVIDER || process.env.TOPUP_PROVIDER === "none") return null;
  throw new Error("Supplier provider is not implemented. Obtain official provider docs first.");
}

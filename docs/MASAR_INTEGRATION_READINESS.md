# MASAR_INTEGRATION_READINESS
Ready: stable product IDs, SKU per color×size, stable order IDs, `external_ref` on products/variants/orders, idempotency keys, JSON/CSV exports (orders, inventory, products, customers, full backup), platform-neutral API handlers.
Before syncing decide: source of truth for stock and prices, order flow direction, conflict rules, double-deduction guard (use movements + idempotency), offline retry, code mapping. No change to MASAR in this project.

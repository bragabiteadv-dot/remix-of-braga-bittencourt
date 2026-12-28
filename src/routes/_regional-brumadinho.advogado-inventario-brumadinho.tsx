import { createFileRoute } from "@tanstack/react-router";
import { regionalLandingRouteOptions } from "@/lib/regional-landing-route";

export const Route = createFileRoute("/_regional-brumadinho/advogado-inventario-brumadinho")(regionalLandingRouteOptions("/advogado-inventario-brumadinho"));

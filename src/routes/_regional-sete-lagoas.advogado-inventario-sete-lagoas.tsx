import { createFileRoute } from "@tanstack/react-router";
import { regionalLandingRouteOptions } from "@/lib/regional-landing-route";

export const Route = createFileRoute("/_regional-sete-lagoas/advogado-inventario-sete-lagoas")(regionalLandingRouteOptions("/advogado-inventario-sete-lagoas"));

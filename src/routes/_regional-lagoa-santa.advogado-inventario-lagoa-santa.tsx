import { createFileRoute } from "@tanstack/react-router";
import { regionalLandingRouteOptions } from "@/lib/regional-landing-route";

export const Route = createFileRoute("/_regional-lagoa-santa/advogado-inventario-lagoa-santa")(regionalLandingRouteOptions("/advogado-inventario-lagoa-santa"));

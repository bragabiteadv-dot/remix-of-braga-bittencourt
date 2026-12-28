import { createFileRoute } from "@tanstack/react-router";
import { regionalLandingRouteOptions } from "@/lib/regional-landing-route";

export const Route = createFileRoute("/_regional-lagoa-santa/advogado-familia-lagoa-santa")(regionalLandingRouteOptions("/advogado-familia-lagoa-santa"));

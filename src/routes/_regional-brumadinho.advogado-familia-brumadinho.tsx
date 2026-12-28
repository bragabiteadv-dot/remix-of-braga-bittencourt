import { createFileRoute } from "@tanstack/react-router";
import { regionalLandingRouteOptions } from "@/lib/regional-landing-route";

export const Route = createFileRoute("/_regional-brumadinho/advogado-familia-brumadinho")(regionalLandingRouteOptions("/advogado-familia-brumadinho"));

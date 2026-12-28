import { createFileRoute } from "@tanstack/react-router";
import { regionalLandingRouteOptions } from "@/lib/regional-landing-route";

export const Route = createFileRoute("/_regional-brumadinho/advogado-revisao-pensao-brumadinho")(regionalLandingRouteOptions("/advogado-revisao-pensao-brumadinho"));

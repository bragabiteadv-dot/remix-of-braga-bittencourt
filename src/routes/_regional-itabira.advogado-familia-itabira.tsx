import { createFileRoute } from "@tanstack/react-router";
import { regionalLandingRouteOptions } from "@/lib/regional-landing-route";

export const Route = createFileRoute("/_regional-itabira/advogado-familia-itabira")(regionalLandingRouteOptions("/advogado-familia-itabira"));

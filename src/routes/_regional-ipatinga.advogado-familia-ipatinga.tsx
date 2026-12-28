import { createFileRoute } from "@tanstack/react-router";
import { regionalLandingRouteOptions } from "@/lib/regional-landing-route";

export const Route = createFileRoute("/_regional-ipatinga/advogado-familia-ipatinga")(regionalLandingRouteOptions("/advogado-familia-ipatinga"));

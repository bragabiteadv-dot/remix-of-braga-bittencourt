import { createFileRoute } from "@tanstack/react-router";
import { regionalLandingRouteOptions } from "@/lib/regional-landing-route";

export const Route = createFileRoute("/_regional-ipatinga/advogado-fixacao-pensao-ipatinga")(regionalLandingRouteOptions("/advogado-fixacao-pensao-ipatinga"));

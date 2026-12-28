import { createFileRoute } from "@tanstack/react-router";
import { regionalLandingRouteOptions } from "@/lib/regional-landing-route";

export const Route = createFileRoute("/_regional-ipatinga/advogado-execucao-pensao-ipatinga")(regionalLandingRouteOptions("/advogado-execucao-pensao-ipatinga"));

import { createFileRoute } from "@tanstack/react-router";
import { regionalLandingRouteOptions } from "@/lib/regional-landing-route";

export const Route = createFileRoute("/_regional-lagoa-santa/advogado-execucao-pensao-lagoa-santa")(regionalLandingRouteOptions("/advogado-execucao-pensao-lagoa-santa"));

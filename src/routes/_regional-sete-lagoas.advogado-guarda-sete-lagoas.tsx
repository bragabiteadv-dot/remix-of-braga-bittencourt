import { createFileRoute } from "@tanstack/react-router";
import { regionalLandingRouteOptions } from "@/lib/regional-landing-route";

export const Route = createFileRoute("/_regional-sete-lagoas/advogado-guarda-sete-lagoas")(regionalLandingRouteOptions("/advogado-guarda-sete-lagoas"));

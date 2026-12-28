import { createFileRoute } from "@tanstack/react-router";
import { regionalLandingRouteOptions } from "@/lib/regional-landing-route";

export const Route = createFileRoute("/_regional-itabira/advogado-guarda-itabira")(regionalLandingRouteOptions("/advogado-guarda-itabira"));

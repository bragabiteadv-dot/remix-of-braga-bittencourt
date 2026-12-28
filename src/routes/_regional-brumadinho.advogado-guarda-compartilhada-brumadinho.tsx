import { createFileRoute } from "@tanstack/react-router";
import { regionalLandingRouteOptions } from "@/lib/regional-landing-route";

export const Route = createFileRoute("/_regional-brumadinho/advogado-guarda-compartilhada-brumadinho")(regionalLandingRouteOptions("/advogado-guarda-compartilhada-brumadinho"));

import { createFileRoute } from "@tanstack/react-router";
import { regionalLandingRouteOptions } from "@/lib/regional-landing-route";

export const Route = createFileRoute("/_regional-vespasiano/advogado-familia-vespasiano")(regionalLandingRouteOptions("/advogado-familia-vespasiano"));

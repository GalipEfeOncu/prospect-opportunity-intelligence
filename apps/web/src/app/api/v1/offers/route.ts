import { saveOffer } from "../../../../server/form-api";

export function POST(request: Request) {
  return saveOffer(request, null);
}

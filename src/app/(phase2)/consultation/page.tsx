import { redirect } from "next/navigation";
import { careAccessHref } from "../shared";

export default function Page() {
  redirect(careAccessHref);
}

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

export default function NotFound() {
  return (
    <PagePlaceholder
      title="Page Not Found"
      action={
        <Link href="/" className={buttonVariants()}>
          Back to home
        </Link>
      }
    />
  );
}

import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/Button";
export default function NotFound() {
  return <PageHeader eyebrow="404" title="Page not found" intro="The page you are looking for does not exist or has moved."><Button href="/">Back to home</Button></PageHeader>;
}

import { Button } from "@/components/common/Button";

type AddButtonProps = {
  href: string;
  label: string;
};

export function AddButton({ href, label }: AddButtonProps) {
  return (
    <Button href={href} variant="primary">
      {label}
    </Button>
  );
}

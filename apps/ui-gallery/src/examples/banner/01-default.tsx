import { Clock01Icon } from "@forgeron/icons";
import { Banner, Button } from "@forgeron/ui";

export default function Default() {
  return (
    <div style={{ width: 340 }}>
      <Banner
        icon={Clock01Icon}
        action={
          <Button size="sm" variant="primary">
            Add a payment method
          </Button>
        }
      >
        12 days of trial left.
      </Banner>
    </div>
  );
}

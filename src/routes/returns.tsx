import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/layout/PolicyPage";
import {
  EXPRESS_SHIPPING_COST,
  formatPrice,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
} from "@/constants";

export const Route = createFileRoute("/returns")({
  component: ReturnsPage,
  head: () => ({
    meta: [
      { title: "Shipping and returns — ComfortCo." },
      { name: "description", content: "Delivery costs, returns and exchanges at ComfortCo." },
      { property: "og:title", content: "Shipping and returns — ComfortCo." },
      {
        property: "og:description",
        content: "Delivery costs, returns and exchanges at ComfortCo.",
      },
    ],
  }),
});

function ReturnsPage() {
  return (
    <PolicyPage
      title="Shipping and returns"
      intro="ComfortCo is a sample store, so nothing is really sent. This is how it would work."
      sections={[
        {
          heading: "Delivery",
          body: `We ship within the EU. Standard delivery is ${formatPrice(STANDARD_SHIPPING_COST)}, or free on orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)}. Express is ${formatPrice(EXPRESS_SHIPPING_COST)}.`,
        },
        {
          heading: "Returns",
          body: "Send back anything unworn and unwashed, with its tags, within 30 days for a refund.",
        },
        {
          heading: "Exchanges",
          body: "Wrong size or colour? Exchange it within the same 30 days.",
        },
        {
          heading: "Refunds",
          body: "Refunds go back to the card you paid with once the garment has been checked.",
        },
      ]}
    />
  );
}

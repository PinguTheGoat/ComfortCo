import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/layout/PolicyPage";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Terms — ComfortCo." },
      { name: "description", content: "The terms for using the ComfortCo sample store." },
      { property: "og:title", content: "Terms — ComfortCo." },
      { property: "og:description", content: "The terms for using the ComfortCo sample store." },
    ],
  }),
});

function TermsPage() {
  return (
    <PolicyPage
      title="Terms"
      intro="ComfortCo is a fictional brand, made as a portfolio project."
      sections={[
        {
          heading: "Orders",
          body: "Nothing here is for sale. Placing an order takes no payment, makes no contract and ships nothing.",
        },
        {
          heading: "Products",
          body: "The garments, prices, mills and certifications describe an imagined company. Please do not rely on them.",
        },
        {
          heading: "Using the site",
          body: "Look around, fill a bag and try the checkout. The site is provided as it is, without any guarantee.",
        },
      ]}
    />
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/layout/PolicyPage";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy — ComfortCo." },
      { name: "description", content: "What this sample store does and does not keep." },
      { property: "og:title", content: "Privacy — ComfortCo." },
      { property: "og:description", content: "What this sample store does and does not keep." },
    ],
  }),
});

function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy"
      intro="This is a sample store. It has no accounts and no database, and it does not send what you type anywhere."
      sections={[
        {
          heading: "Your bag",
          body: "The garments in your bag are saved in this browser, so they are still there when you come back. Empty the bag or clear your browser data to remove them.",
        },
        {
          heading: "Checkout",
          body: "The checkout is a demo. The details you enter stay on the page and disappear when you leave. Please use made-up ones.",
        },
        {
          heading: "Newsletter",
          body: "The sign-up forms are for show. Your email address is not sent or stored.",
        },
        {
          heading: "Tracking",
          body: "The store itself sets no advertising or analytics cookies.",
        },
      ]}
    />
  );
}

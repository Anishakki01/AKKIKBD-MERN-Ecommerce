import { useSEO } from "@/hooks/useSEO";

const RefundPolicy = () => {
  useSEO({
    title: "Refund Policy | AKKIKBD",
    description:
      "Understand AKKIKBD’s refund, return, and cancellation policies."
  });

  return (
    <div className="container max-w-4xl py-16">
      <h1 className="text-3xl font-bold mb-6">Refund & Cancellation Policy</h1>

      <p className="text-muted-foreground mb-6">
        Customer satisfaction is important to us at <strong>AKKIKBD</strong>.
        Please review our refund and cancellation policy below.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">Returns</h2>
      <p className="text-muted-foreground">
        Products can be returned within 7 days of delivery, provided they are
        unused and in original condition.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">Refunds</h2>
      <p className="text-muted-foreground">
        Once the return is approved, refunds will be processed within 5–7
        business days to the original payment method.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">Cancellations</h2>
      <p className="text-muted-foreground">
        Orders can be cancelled before dispatch. Once shipped, cancellation is
        not possible.
      </p>

      <p className="text-sm text-muted-foreground mt-10">
        Last updated: {new Date().getFullYear()}
      </p>
    </div>
  );
};

export default RefundPolicy;

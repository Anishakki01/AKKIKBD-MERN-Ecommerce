import { useSEO } from "@/hooks/useSEO";

const TermsConditions = () => {
  useSEO({
    title: "Terms & Conditions | AKKIKBD",
    description:
      "Review the terms and conditions that govern the use of AKKIKBD services."
  });

  return (
    <div className="container max-w-4xl py-16">
      <h1 className="text-3xl font-bold mb-6">Terms & Conditions</h1>

      <p className="text-muted-foreground mb-6">
        By accessing or using <strong>AKKIKBD</strong>, you agree to comply with
        the following terms and conditions. Please read them carefully.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">Use of Website</h2>
      <p className="text-muted-foreground">
        You agree to use this website for lawful purposes only and not to engage
        in any activity that may harm the platform or its users.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">Product Information</h2>
      <p className="text-muted-foreground">
        We strive to ensure all product details are accurate. However, minor
        variations may occur.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">Limitation of Liability</h2>
      <p className="text-muted-foreground">
        AKKIKBD shall not be liable for any indirect or consequential damages
        arising from the use of our services.
      </p>

      <p className="text-sm text-muted-foreground mt-10">
        Last updated: {new Date().getFullYear()}
      </p>
    </div>
  );
};

export default TermsConditions;

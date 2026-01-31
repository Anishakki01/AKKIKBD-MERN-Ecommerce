import { useSEO } from "@/hooks/useSEO";

const PrivacyPolicy = () => {
  useSEO({
    title: "Privacy Policy | AKKIKBD",
    description:
      "Learn how AKKIKBD collects, uses, and protects your personal information."
  });

  return (
    <div className="container max-w-4xl py-16">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>

      <p className="text-muted-foreground mb-6">
        At <strong>AKKIKBD</strong>, we respect your privacy and are committed to
        protecting your personal data. This Privacy Policy explains how we
        collect, use, and safeguard your information.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">Information We Collect</h2>
      <ul className="list-disc ml-6 text-muted-foreground space-y-2">
        <li>Personal details such as name, email, and contact information</li>
        <li>Order and transaction history</li>
        <li>Browsing data to improve user experience</li>
      </ul>

      <h2 className="text-xl font-semibold mt-8 mb-2">How We Use Your Data</h2>
      <p className="text-muted-foreground">
        We use your information to process orders, provide customer support,
        improve our services, and communicate important updates.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">Data Security</h2>
      <p className="text-muted-foreground">
        We implement industry-standard security measures to ensure your data
        remains safe and confidential.
      </p>

      <p className="text-sm text-muted-foreground mt-10">
        Last updated: {new Date().getFullYear()}
      </p>
    </div>
  );
};

export default PrivacyPolicy;

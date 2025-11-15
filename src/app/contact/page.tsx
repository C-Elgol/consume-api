import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function Contact() {
  return (
    <Section>
      <h1 className="mb-12 text-center text-4xl font-bold">Get in Touch</h1>
      <form className="mx-auto max-w-xl space-y-6">
        <input
          placeholder="Your Name"
          className="w-full rounded-lg border p-4"
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full rounded-lg border p-4"
          required
        />
        <textarea
          placeholder="Message"
          rows={6}
          className="w-full rounded-lg border p-4"
          required
        />
        <Button className="w-full">Send Message</Button>
      </form>
    </Section>
  );
}
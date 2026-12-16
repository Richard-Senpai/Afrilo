/**
 * Contact Page (/contact) — Lagos atelier contact details and inquiry form.
 */

import type { Metadata } from "next";
import { Mail, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui";
import { ContactForm } from "@/components/editorial/ContactForm";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Atelier",
  description:
    "Reach the Afrilo Lagos atelier for sizing guidance, family capsule styling, and order care.",
};

export default function ContactPage() {
  return (
    <div className="py-12 lg:py-20">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-rose">
              Client Care
            </p>
            <h1 className="font-heading text-4xl font-extrabold text-burgundy sm:text-5xl">
              Speak with our atelier.
            </h1>
            <p className="text-base leading-relaxed text-black/75">
              Whether you need help selecting between sizes, coordinating a
              multi-generational family order, or tracking a shipment, our team
              in Lagos is here to assist personally.
            </p>

            <div className="mt-2 flex flex-col gap-4 rounded-[var(--radius-card)] bg-blush p-6 text-sm text-black/80">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />
                <div>
                  <p className="font-heading font-bold text-burgundy">
                    Lagos Atelier
                  </p>
                  <p>Victoria Island, {SITE_CONFIG.contact.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />
                <div>
                  <p className="font-heading font-bold text-burgundy">Email</p>
                  <p>{SITE_CONFIG.contact.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />
                <div>
                  <p className="font-heading font-bold text-burgundy">Hours</p>
                  <p>Monday – Saturday, 9:00 AM – 6:00 PM WAT</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </div>
  );
}

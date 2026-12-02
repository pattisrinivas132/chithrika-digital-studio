import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export function FinalEnquiry() {
  return (
    <section className="photo-section photo-booking" aria-labelledby="booking-heading">
      <Container>
        <h2 id="booking-heading">Tell us about <em>your day.</em></h2>
        <p className="photo-intro">Share the date, the place and what you have in mind.</p>
        <ButtonLink href="/contact">Enquire about a session</ButtonLink>
      </Container>
    </section>
  );
}

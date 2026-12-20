import { Btn, Container } from './ui';

/** Light closing band used near the bottom of subpages. */
export function CtaBand({ lines = ['Ready when your next lead is.', 'Let us build yours.'] as [string, string] }) {
  return (
    <Container className="py-16">
      <div data-reveal="" className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-mist px-7 py-9 sm:px-10">
        <p className="font-display max-w-xl text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-[-0.03em]">
          {lines[0]} <span className="hl">{lines[1]}</span>
        </p>
        <Btn href="/book">Book a call</Btn>
      </div>
    </Container>
  );
}

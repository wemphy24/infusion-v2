export default function Guarantee() {
  return (
    <section
      id="pay-when-done"
      aria-labelledby="guarantee-heading"
      className="text-center px-4 py-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-2xl font-medium italic text-ink">Guarantee</p>
            <h2 id="guarantee-heading" className="text-ink">
              You pay only when your company is registered. Not before.
            </h2>
          </div>
          <p className="text-text-primary">
            Most firms take your money upfront and disappear halfway through. We
            invert that. You pay the full fee only after we place the AHU
            decree, NIB, and tax ID in your hands. If we fail to deliver, you
            owe nothing. This is our written commitment, confirmed on every
            engagement letter we sign.
          </p>
        </div>
      </div>
    </section>
  );
}

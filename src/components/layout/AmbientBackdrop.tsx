export function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#08080A]">
      {/* Subtle deep-purple atmospheric lighting */}
      <div
        className="absolute -top-[22%] left-1/2 h-[72vh] w-[95vw] -translate-x-1/2 rounded-full opacity-55 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #21172F 0%, rgba(33,23,47,0.22) 55%, transparent 78%)' }}
      />
      <div
        className="absolute bottom-[-18%] right-[-10%] h-[55vh] w-[55vw] rounded-full opacity-35 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #21172F 0%, transparent 72%)' }}
      />
      <div
        className="absolute top-[42%] left-[-12%] h-[42vh] w-[42vw] rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(198,177,111,0.18) 0%, transparent 72%)' }}
      />
      {/* Ultra-fine film grain */}
      <div className="veliam-grain absolute inset-0 opacity-[0.045]" />
    </div>
  );
}

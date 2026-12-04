import { IconBlessing, IconCheck, IconCoin } from "@/components/icons";
import { cn } from "@/lib/cn";

function Toast({
  icon,
  title,
  body,
  className,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  className: string;
}) {
  return (
    <div
      className={cn(
        "absolute z-50 flex w-[214px] items-start gap-2.5 rounded-2xl bg-white/95 p-3 text-left shadow-[0_18px_40px_-12px_rgba(36,4,12,0.55)] ring-1 ring-black/5 backdrop-blur",
        className,
      )}
    >
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-maroon text-gold">{icon}</span>
      <span className="min-w-0">
        <span className="block text-[13px] leading-tight font-semibold text-kohl">{title}</span>
        <span className="mt-0.5 block truncate text-xs text-ash">{body}</span>
      </span>
    </div>
  );
}

export function HeroEnvelope() {
  return (
    <div className="relative mx-auto h-[540px] w-[300px] select-none sm:w-[320px]" aria-hidden>
      <div className="anim-envelope absolute inset-x-0 bottom-[76px] h-[200px] [perspective:900px]">
        <div className="absolute inset-0 rounded-[14px] bg-[#e7cf9f] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]" />
        <div
          className="anim-flap absolute inset-x-0 top-0 z-10 h-[118px] bg-gradient-to-b from-[#f1dfb8] to-[#e2c48a]"
          style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
        />
        <div className="anim-card absolute inset-x-5 bottom-[44px] z-20 h-[360px] rounded-[16px] bg-maroon p-[5px] shadow-xl ring-1 ring-gold/70">
          <div className="flex h-full flex-col items-center rounded-[12px] border border-gold/70 bg-ivory px-4 pt-6 text-center">
            <svg viewBox="0 0 120 30" className="h-6 w-24" aria-hidden>
              <path d="M4 15h38M78 15h38" stroke="#E0B15A" strokeWidth="1" />
              <circle cx="60" cy="15" r="9" fill="none" stroke="#E0B15A" strokeWidth="1.2" />
              <path d="M60 7.5c2 2.6 3.8 4.3 3.8 6.8a3.8 3.8 0 0 1-7.6 0c0-2.5 1.8-4.2 3.8-6.8Z" fill="#E0B15A" />
            </svg>
            <p className="mt-3 font-display text-[15px] text-maroon/80 italic">The Sharma and Verma families</p>
            <p className="mt-1 font-hindi text-[13px] text-kohl/70">शुभ विवाह में सादर आमंत्रित</p>
            <p className="mt-3 font-display text-[34px] leading-none font-bold text-maroon">Priya</p>
            <p className="font-display text-lg text-gold">&amp;</p>
            <p className="font-display text-[34px] leading-none font-bold text-maroon">Rahul</p>
            <div className="foil-rule my-4 w-40" />
            <p className="font-display text-lg font-semibold text-kohl">Sunday, 14 February</p>
            <p className="text-xs text-ash">Sagar Lawns, Bhopal</p>
            <span className="mt-4 rounded-full bg-maroon px-5 py-2 text-xs font-semibold text-ivory">RSVP</span>
          </div>
        </div>
        <div
          className="absolute inset-x-0 bottom-0 z-30 h-[120px] rounded-b-[14px] bg-gradient-to-b from-[#f6e6c4] to-[#ecd4a2] shadow-[0_-6px_18px_-10px_rgba(0,0,0,0.35)]"
          style={{ clipPath: "polygon(0 0, 50% 42%, 100% 0, 100% 100%, 0 100%)" }}
        />
        <div className="anim-coin absolute bottom-[40px] left-1/2 z-40 -ml-6 flex size-12 items-center justify-center rounded-full bg-gradient-to-b from-[#f3d68f] to-[#c8963f] shadow-lg ring-2 ring-[#f6e3b4]">
          <span className="font-display text-xl font-bold text-maroon">₹1</span>
        </div>
      </div>

      <Toast
        className="anim-toast-1 -left-3 top-[368px] sm:-left-28"
        icon={<IconCheck size={16} />}
        title="Sunita Sharma is coming"
        body="4 people, all functions"
      />
      <Toast
        className="anim-toast-2 -right-3 top-[414px] sm:-right-32"
        icon={<IconBlessing size={16} />}
        title="Mausi ji sent blessings"
        body="“Sada khush raho, beta”"
      />
      <Toast
        className="anim-toast-3 left-4 top-[476px] sm:-left-12"
        icon={<IconCoin size={16} />}
        title="₹501 shagun received"
        body="Added to your register"
      />
    </div>
  );
}

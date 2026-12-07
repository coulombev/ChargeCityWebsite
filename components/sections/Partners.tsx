import Image from "next/image";

type Logo = { name: string; src: string; width: number; height: number };

const strategic: Logo[] = [
  { name: "Brightblu", src: "/images/partners/brightblu.png", width: 200, height: 200 },
  { name: "Exicom", src: "/images/partners/exicom.jpg", width: 200, height: 200 },
  { name: "Tellus Power", src: "/images/partners/tellus.png", width: 512, height: 512 },
  { name: "EO Charging", src: "/images/partners/eo.png", width: 225, height: 225 },
];

const clients: Logo[] = [
  { name: "Select CITYWALK", src: "/images/partners/select-citywalk.png", width: 301, height: 184 },
  { name: "HCL", src: "/images/partners/hcl.png", width: 1600, height: 900 },
  { name: "Aarone Group", src: "/images/partners/aarone.png", width: 243, height: 207 },
  { name: "Jubilant FoodWorks", src: "/images/partners/jubilant-foodworks.png", width: 254, height: 198 },
  { name: "Assotech", src: "/images/partners/assotech.png", width: 300, height: 150 },
  { name: "Smartworks", src: "/images/partners/smartworks.png", width: 1600, height: 195 },
  { name: "Skymark One", src: "/images/partners/skymark-one.jpg", width: 200, height: 200 },
  { name: "Baani", src: "/images/partners/baani.jpg", width: 633, height: 480 },
];

function LogoTile({ logo }: { logo: Logo }) {
  return (
    <div className="flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl bg-white px-5 ring-1 ring-stone/10">
      <Image
        src={logo.src}
        alt={logo.name}
        width={logo.width}
        height={logo.height}
        sizes="160px"
        className="max-h-12 w-auto object-contain"
      />
    </div>
  );
}

export default function Partners() {
  return (
    <section aria-labelledby="partners-heading" className="border-y border-stone/10 bg-warm-white py-14">
      <div className="container-page">
        <h2
          id="partners-heading"
          className="text-center font-sans text-xs font-semibold tracking-[0.18em] text-stone uppercase"
        >
          Strategic partners &amp; clients
        </h2>
      </div>
      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {[...strategic, ...clients, ...strategic, ...clients].map((logo, i) => (
            <div key={`${logo.name}-${i}`} aria-hidden={i >= strategic.length + clients.length}>
              <LogoTile logo={logo} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export { Partners };

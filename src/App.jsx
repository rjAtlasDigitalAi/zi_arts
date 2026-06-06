import React from "react";
import {
  Search,
  User,
  ShoppingCart,
  Truck,
  ShieldCheck,
  Headphones,
  Star,
  Share2,
  Globe2,
  Menu,
} from "lucide-react";

const products = [
  {
    title: "Girl With Flower Frame",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Deer In The Wood",
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Perfect Abstract Painting",
    img: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Personalized Oil Paintings",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop",
  },
];

const approaches = [
  {
    icon: <Truck size={18} />,
    title: "FAST SHIPPING",
    desc: "Rapid delivery for your curated masterpieces, handled with gallery-standard care.",
    bg: "bg-[#f8d5ee]",
  },
  {
    icon: <ShieldCheck size={18} />,
    title: "SAFE DELIVERY",
    desc: "Insured and secure packaging ensuring your artwork arrives in pristine condition.",
    bg: "bg-[#8df2bd]",
  },
  {
    icon: <Headphones size={18} />,
    title: "SUPPORT 24/7",
    desc: "Our art consultants are available around the clock to assist your collection journey.",
    bg: "bg-[#d9d2ff]",
  },
];

function Header() {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-2 py-5 sm:px-6 md:py-7 lg:px-10">
      <a
        href="/"
        className="shrink-0"
      >
        <img src="/zi_arts_logo.jpg" alt="ZI Arts Logo" className="h-12 w-auto sm:h-16 lg:h-20" />
      </a>

      <nav className="hidden items-center gap-7 text-[13px] text-[#5d5d6b] md:flex lg:gap-9">
        <a href="#" className="border-b border-green pb-1 text-green">
          Home
        </a>
        <a href="#">Shop</a>
        <a href="#">Product</a>
        <a href="#">Artists</a>
        <a href="#">Journal</a>
      </nav>

      <div className="flex items-center gap-3 text-[#050617] sm:gap-5">
        <Search size={17} strokeWidth={1.8} />
        <User size={17} strokeWidth={1.8} />

        <div className="relative">
          <ShoppingCart size={18} strokeWidth={1.8} />
          <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-green text-[9px] font-semibold text-white">
            0
          </span>
        </div>

        <button className="grid h-9 w-9 place-items-center rounded-full border border-[#dedee6] md:hidden">
          <Menu size={18} />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-0 pb-16 pt-8 sm:px-6 md:pb-20 md:pt-12 lg:grid-cols-2 lg:px-10 lg:pb-28 lg:pt-24">
      <div className="min-w-0 px-4 text-center sm:px-0 lg:text-left">
        <h1 className="mx-auto max-w-xl text-[clamp(2.5rem,10vw,4rem)] font-medium leading-[1.04] tracking-[-0.05em] text-[#050617] lg:mx-0 lg:text-[64px]">
          Contemporary <br />
          <span className="text-green">Texture Art Studio</span>
        </h1>

        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#626276] sm:text-[15px] lg:mx-0 lg:mt-7">
          ✨ Gold Leaf • Minimal • Abstract <br />
          🖼 Custom Art | Commissions
        </p>

        <div className="mt-7 flex flex-col items-center gap-5 sm:flex-row sm:justify-center lg:justify-start">
          <button className="w-full max-w-xs rounded-xl bg-green px-7 py-4 text-[13px] font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:shadow-soft sm:w-auto">
            Explore All Things
          </button>

          <div className="flex items-center justify-center gap-3">
            <div className="flex -space-x-3">
              {[
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
              ].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className="h-8 w-8 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <span className="max-w-[120px] text-left text-[12px] leading-4 text-[#686878] sm:max-w-none">
              Meet Our Expert Artist
            </span>
          </div>
        </div>
      </div>

      {/* Mobile / tablet visual */}
      <div className="block lg:hidden">
        <div className="mx-auto max-w-md rounded-none bg-white p-4 shadow-soft sm:rounded-2xl">
          <img
            src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=900&auto=format&fit=crop"
            alt=""
            className="aspect-[4/3] w-full rounded-none object-cover sm:rounded-xl"
          />
          <div className="pt-5 text-center">
            <h3 className="text-2xl font-medium leading-tight text-[#050617]">
              Contemporary <span className="text-green">Texture Art</span>
            </h3>
            <p className="mx-auto mt-3 max-w-xs text-xs leading-5 text-[#777]">
              Bring textured minimalism into your favorite living space.
            </p>
          </div>
        </div>
      </div>

      {/* Desktop visual */}
      <div className="relative hidden min-h-[430px] lg:block">
        <div className="absolute right-16 top-8 h-[310px] w-[430px] rotate-[-2deg] rounded-md bg-white p-4 shadow-soft">
          <div className="mb-4 h-5 w-full rounded bg-[#f4f4f0]" />
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=900&auto=format&fit=crop"
              alt=""
              className="h-40 w-full rounded-sm object-cover"
            />
            <div className="pt-6">
              <h3 className="text-2xl font-medium leading-tight">
                Contemporary <span className="text-green">Texture Art</span>
              </h3>
              <p className="mt-4 text-xs leading-5 text-[#777]">
                Bring textured minimalism into your living space.
              </p>
              <button className="mt-5 rounded bg-green px-5 py-2 text-xs text-white">
                Shop Now
              </button>
            </div>
          </div>
        </div>

        <div className="absolute right-0 top-24 h-[340px] w-[260px] rotate-[7deg] rounded-xl bg-white p-4 shadow-soft">
          <div className="h-full rounded-lg bg-[#f7f1e7] p-4">
            <img
              src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800&auto=format&fit=crop"
              alt=""
              className="h-60 w-full rounded-full object-cover shadow-card"
            />
            <div className="mx-auto mt-5 h-3 w-36 rounded-full bg-[#e6d9c1]" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Banner() {
  return (
    <section className="mx-auto w-full max-w-7xl px-0 pb-14 sm:px-6 md:pb-20 lg:px-10 lg:pb-24">
      <div className="overflow-hidden rounded-none shadow-soft sm:rounded-2xl">
        <img
          src="/zi_arts_banner.png"
          alt="ZI Arts Banner"
          className="block h-auto w-full object-cover transition-transform duration-1000 hover:scale-[1.02]"
        />
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
      <div className="mb-8 flex flex-col items-center gap-3 text-center sm:mb-12 sm:flex-row sm:text-left lg:mb-14">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-green text-green">
          <Star size={15} />
        </span>
        <h2 className="text-2xl font-medium uppercase tracking-[0.14em] text-[#07081b] sm:text-[32px] sm:tracking-[0.18em]">
          Our Approach
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {approaches.map((item, index) => (
          <div
            key={index}
            className="rounded-xl border border-[#dedee6] bg-white/55 p-6 backdrop-blur-sm sm:p-7 lg:p-9"
          >
            <div
              className={`mb-6 grid h-10 w-10 place-items-center rounded-lg sm:mb-8 lg:mb-10 ${item.bg}`}
            >
              {item.icon}
            </div>
            <h3 className="text-lg font-medium text-[#111225] sm:text-[20px]">
              {item.title}
            </h3>
            <p className="mt-4 max-w-none text-[13px] leading-6 text-[#6f6f7f] lg:max-w-xs">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturedArtworks() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-10 lg:py-36">
      <h2 className="mb-9 text-center text-[clamp(2rem,7vw,2.625rem)] font-medium tracking-[-0.04em] sm:mb-12 lg:mb-16">
        Featured Artworks
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        {products.map((product, index) => (
          <div key={index} className="text-center">
            <div className="relative rounded-xl border border-[#d6d6df] bg-white p-3 sm:p-4">
              <span className="absolute left-3 top-3 z-10 bg-green px-2 py-1 text-[9px] font-semibold uppercase text-white sm:left-4 sm:top-4">
                New
              </span>
              <div className="grid aspect-[4/5] place-items-center bg-[#f4f4f2]">
                <img
                  src={product.img}
                  alt={product.title}
                  className="h-[92%] w-[84%] object-cover shadow-card sm:w-[82%]"
                />
              </div>
            </div>

            <h3 className="mt-4 text-sm text-[#202033] sm:mt-5">
              {product.title}
            </h3>

            <div className="mt-2 flex justify-center gap-2 text-[12px]">
              <span className="font-medium text-green">$25.00</span>
              <span className="text-[#8c8c99] line-through">$30.00</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function PromoSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-0 pb-20 sm:px-6 md:pb-24 lg:px-10 lg:pb-32">
      <div className="grid overflow-hidden rounded-none bg-[#dedede] sm:rounded-2xl lg:grid-cols-2">
        <div className="bg-navy px-6 py-12 text-center text-white sm:px-10 sm:py-16 md:px-16 lg:py-20 lg:text-left">
          <h2 className="mx-auto max-w-md text-[clamp(2rem,7vw,2.625rem)] font-medium leading-[1.08] tracking-[-0.05em] lg:mx-0">
            Our Passion is Your Inspiration
          </h2>

          <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-white/70 lg:mx-0 lg:mt-8">
            With each Livary Wall we send you our passion for beautiful things
            for your home. The content of each wall is agreed with the Creators.
          </p>

          <button className="mt-8 rounded-xl bg-green px-8 py-4 text-[13px] font-semibold text-white lg:mt-10">
            Shop Now
          </button>
        </div>

        <div className="grid place-items-center px-4 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-20">
          <div className="flex w-full max-w-lg flex-col items-center gap-6 rounded-xl bg-white p-5 text-center shadow-soft sm:flex-row sm:p-8 sm:text-left">
            <img
              src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop"
              alt=""
              className="aspect-[4/3] w-full rounded-lg object-cover sm:h-28 sm:w-48"
            />
            <div className="min-w-0">
              <h3 className="text-base font-medium sm:text-lg">
                Our Passion is Your Inspiration
              </h3>
              <p className="mt-3 text-[11px] leading-5 text-[#6f6f7b]">
                Premium wall artworks curated for modern spaces.
              </p>
              <button className="mt-4 rounded bg-green px-5 py-2 text-[11px] text-white">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Owner() {
  return (
    <section className="mx-auto w-full max-w-7xl px-0 pb-20 sm:px-6 md:pb-24 lg:px-10 lg:pb-32">
      <div className="group relative overflow-hidden rounded-none shadow-soft sm:rounded-3xl">
        <img
          src="/zi_arts_owner.png"
          alt="ZI Arts Owner"
          className="h-[420px] w-full object-cover object-center transition-transform duration-1000 group-hover:scale-105 sm:h-[500px] lg:h-[550px]"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-navy/90 via-navy/45 to-transparent px-5 py-8 text-center text-white sm:p-10 lg:p-12">
          <h2 className="mb-3 text-2xl font-medium tracking-tight sm:text-3xl md:text-4xl">
            Meet the Owner
          </h2>

          <p className="mb-5 max-w-xl text-xs leading-relaxed text-white/80 sm:text-sm md:text-[15px]">
            "Art is not just what you see, but what you make others feel. We
            curate pieces that speak directly to your soul and elevate your
            living spaces."
          </p>

          <div className="h-1 w-16 rounded-full bg-green" />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#d9d9df] bg-white/20">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 text-center sm:px-6 md:py-16 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-20 lg:text-left">
        <div className="flex flex-col items-center lg:items-start">
          <img src="/zi_arts_logo.jpg" alt="ZI Arts Logo" className="h-12 w-auto sm:h-16 lg:h-20" />
          <p className="mt-4 max-w-xs text-[12px] leading-5 text-[#777785]">
            © 2024 ZiArts | Contemporary Texture Art Studio.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-[12px] text-[#696978] lg:gap-8">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Shipping & Returns</a>
          <a href="#">Contact Us</a>
        </div>

        <div className="flex gap-3">
          <button className="grid h-9 w-9 place-items-center rounded border border-[#d7d7df]">
            <Share2 size={15} />
          </button>
          <button className="grid h-9 w-9 place-items-center rounded border border-[#d7d7df]">
            <Globe2 size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <Header />
      <Hero />
      <Banner />
      <Approach />
      <FeaturedArtworks />
      <PromoSection />
      <Owner />
      <Footer />
    </main>
  );
}

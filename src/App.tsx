import { useMemo, useEffect } from "react";

/**
 * Landing page para "Emerson Matarrazzo | Revendas Oficiais"
 * Stack esperada no Bolt: React + TailwindCSS. Não depende de libs externas.
 * Substitua os assets quando tiver as imagens reais.
 */

const WA_PHONE = "5511993670601"; // Número oficial de WhatsApp

export default function LandingEmerson() {
  const waText = useMemo(
    () => encodeURIComponent("Olá, vim do site e quero ver o catálogo."),
    []
  );
  const waLink = `https://wa.me/${WA_PHONE}?text=${waText}`;

  useEffect(() => {
    const handleSmoothScroll = (e: Event) => {
      e.preventDefault();
      const target = e.target as HTMLAnchorElement;
      const href = target.getAttribute('href');
      
      if (href === '#inicio') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (href === '#marcas') {
        const element = document.getElementById('marcas');
        element?.scrollIntoView({ behavior: 'smooth' });
      } else if (href === '#ofertas' || href === '#contato') {
        window.open(waLink, '_blank');
      }
    };

    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
      link.addEventListener('click', handleSmoothScroll);
    });

    return () => {
      navLinks.forEach(link => {
        link.removeEventListener('click', handleSmoothScroll);
      });
    };
  }, [waLink]);

  return (
    <div className="min-h-screen bg-[#fffbf4] text-gray-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#fffbf4]/80 backdrop-blur supports-[backdrop-filter]:bg-[#fffbf4]/60 border-b border-gray-100">
        <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a href="#inicio" className="font-semibold">
            <div className="flex items-baseline gap-2 md:flex-row flex-col md:items-baseline items-start">
              <span className="text-xl sm:text-2xl text-black whitespace-nowrap">Emerson Matarrazzo</span>
              <span className="text-sm text-black md:mt-0 -mt-1">Revendas Oficiais</span>
            </div>
          </a>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#inicio" className="text-black hover:opacity-70">Início</a>
            <a href="#marcas" className="text-black hover:opacity-70">Marcas</a>
            <a href="#ofertas" className="text-black hover:opacity-70">Ofertas</a>
            <a href="#contato" className="text-black hover:opacity-70">Contato</a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 bg-[#c92825] text-white hover:opacity-90 transition"
              aria-label="Falar no WhatsApp"
            >
              Falar no WhatsApp
            </a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="inicio" className="bg-[#fffbf4]">
        <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 px-4 py-14 md:py-20 items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-snug tracking-tight text-black text-left md:text-left max-w-[90%] md:max-w-none mx-auto md:mx-0">
              As melhores marcas em um só lugar, com um vendedor de confiança.
            </h1>
            <p className="mt-4 text-black text-lg text-left md:text-left max-w-[90%] md:max-w-none mx-auto md:mx-0">
              Cosméticos, chocolates, perfumes, suplementos e muito mais.
            </p>
            <div className="mt-6 max-w-[90%] md:max-w-none mx-auto md:mx-0">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-2xl px-5 py-3 bg-[#c92825] text-white hover:opacity-90 transition"
              >
                Ver Catálogo no WhatsApp
              </a>
            </div>
          </div>
          <div className="relative hidden md:block">
            {/* Placeholder de foto do Emerson */}
            <div className="aspect-[4/5] w-full rounded-3xl bg-white overflow-hidden flex items-center justify-center">
              <img
                src="https://i.ibb.co/cc67rj3f/cff9f4da-7a36-4fb1-b9b7-9786041d46c1.png"
                alt="Emerson Matarrazzo"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-black">Sobre o Emerson</h2>
        <div className="mt-6 flex flex-col md:grid md:grid-cols-[88px,1fr] gap-5 items-center md:items-start">
          <img
            src="https://i.ibb.co/cc67rj3f/cff9f4da-7a36-4fb1-b9b7-9786041d46c1.png"
            alt="Emerson Matarrazzo"
            className="size-22 rounded-2xl object-cover mb-3 md:mb-0"
            loading="lazy"
          />
          <p className="text-black leading-relaxed text-center md:text-left">
            Oi, sou o Emerson Matarrazzo, vendedor oficial de grandes marcas. Meu compromisso é oferecer
            produtos originais, atendimento personalizado e entrega rápida.
          </p>
        </div>
      </section>

      {/* MARCAS (grade fixa com logos clicáveis) */}
      <section id="marcas" className="bg-white border-y border-[#fffbf4]">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-black">Marcas que revendo</h2>
          <p className="mt-2 text-black text-sm">Clique em qualquer marca para falar comigo no WhatsApp.</p>

          {(() => {
            const brands: { name: string; file: string }[] = [
              { name: "O Boticário", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/O-boticario-logo-0-599x599.png" },
              { name: "Cacau Show", logo: "https://logodownload.org/wp-content/uploads/2017/07/cacau-show-logo-0.png" },
              { name: "Avon", logo: "https://cdn.freebiesupply.com/logos/large/2x/avon-5-logo-png-transparent.png" },
              { name: "Natura", logo: "https://logodownload.org/wp-content/uploads/2014/05/natura-logo-16.png" },
              { name: "Hinode", logo: "https://logodownload.org/wp-content/uploads/2016/09/hinode-logo-1-1.png" },
              { name: "Herbalife", logo: "https://logodownload.org/wp-content/uploads/2016/09/herbalife-logo-0.png" },
              { name: "Use Lingerie", logo: "https://uselingerie.com.br/wp-content/uploads/2019/12/logo_use.png" },
              { name: "Mix Lar", logo: "https://www.mixlar.com.br/blog/wp-content/uploads/2015/06/unnamed.png" },
              { name: "Creamy", logo: "https://shoppingsaojose.com.br/admin/files/loja/330/thumbnail2/66433996a59e04e5f166414ebac2de10.png" },
              { name: "Skelt", logo: "https://res.cloudinary.com/beleza-na-web/image/upload/f_auto,fl_progressive,q_auto:best/v1/brand/2019_04_29/d9f6cf59-4cf5-47b5-a8de-68e95dadec8f-marca-skelt-carrossel.svg" },
              { name: "Phytoterápica", logo: "https://phytoterapica.vtexassets.com/assets/vtex/assets-builder/phytoterapica.tema-phytoterapica/4.1.2/imgs/Logo_Phyto_Vertical___bba64b59081cb05d365d0d3387042c00.png" },
              { name: "Crystalli", logo: "https://www.abevd.org.br/wp-content/uploads/crystallii-logo-200x200-2.png" },
              { name: "Rituária", logo: "https://res.cloudinary.com/beleza-na-web/image/upload/f_auto,fl_progressive,q_auto:best/v1/brand/2023_08_17_10_57_18_3/dc857d4c-ec9e-46ce-bbb8-01db0597ed67-marca-rituaria-carrossel.svg" },
              { name: "Plush", logo: "https://i.ibb.co/C3bcM86R/logo-plush-semijoias-luxo-removebg-preview.png" },
              { name: "Rommanel", logo: "https://www.shoppingconquistasul.com.br/wp-content/uploads/2019/01/rommanel-logo-nova.png" },
            ];
            const waFor = (brand: string) =>
              `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(
                `Olá, tenho interesse nos produtos da ${brand}.`
              )}`;

            return (
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
                {brands.map((b) => (
                  <a
                    key={b.name}
                    href={waFor(b.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-center p-6 md:p-8 rounded-2xl border border-[#fffbf4] bg-[#fffbf4] hover:shadow-md transition-all duration-200 aspect-square"
                    aria-label={`Falar sobre ${b.name} no WhatsApp`}
                  >
                    <img
                      src={b.logo}
                      alt={`Logo ${b.name}`}
                      className="w-4/5 h-4/5 md:w-4/5 md:h-4/5 object-contain opacity-90 group-hover:opacity-100 transition-opacity"
                      loading="lazy"
                    />
                  </a>
                ))}
              </div>
            );
          })()}
        </div>
      </section>

      {/* OFERTAS (âncora simples) */}
      <section id="ofertas" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-black">Ofertas</h2>
        <div className="mt-6">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-2xl px-5 py-3 bg-[#c92825] text-white hover:opacity-90 transition"
          >
            Falar com Emerson no WhatsApp
          </a>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-[#c92825] text-white" id="contato">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 text-center">
          <h3 className="text-2xl md:text-3xl font-bold">
            Quer receber novidades e promoções exclusivas?
          </h3>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center rounded-2xl px-6 py-3 bg-[#fffbf4] text-[#c92825] hover:opacity-90 transition"
          >
            Falar com Emerson no WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#fffbf4]">
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-black flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Emerson Matarrazzo. Todos os direitos reservados.</p>
          <p className="text-center md:text-right">
            *Marcas exibidas pertencem aos respectivos proprietários. Vendas como revendedor autorizado onde aplicável.
          </p>
        </div>
      </footer>

      {/* FLOAT WA BUTTON */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir conversa no WhatsApp"
        className="fixed right-4 bottom-4 md:right-6 md:bottom-6 rounded-full shadow-lg bg-[#c92825] hover:opacity-90 text-white px-4 py-3 transition"
      >
        WhatsApp
      </a>
    </div>
  );
}
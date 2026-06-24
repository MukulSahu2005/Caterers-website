
import { useState, useEffect } from "react";
import { BRAND, Icons } from "../constants";

//  NAVLINKS 
const NAV_LINKS = ["Home", "About", "Services", "Gallery", "Testimonials", "Contact"];

const scrollTo = (id, cb) => {
  if (cb) cb();   //callback - if we have callback then execute it !
  if (id === "Home") { 
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
};

//NAVBAR 


const Navbar = () => {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60); 
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div   
    className={`bg-royal fixed top-0 left-0 right-0 z-50 transition-all duration-500 
      ${scrolled
        ? "py-2 bg-royal-dark/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(212,175,55,0.12)]"
        : "py-4 bg-gradient-to-b from-black/60 to-transparent"
      }`
    }>
      {/* logo */}
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button
          onClick={() => scrollTo("Home")}
          className="text-left bg-transparent border-0 cursor-pointer"
        >
          <div className="font-cinzel text-gold text-2xl font-black tracking-[3px] leading-none">
            {BRAND.name}
          </div>
          <div className=" font-raleway text-gold/50 text-[15px]  tracking-[1px] uppercase mt-0.5">
            {BRAND.tagline}
          </div>
        </button>
      </div>

      {/* Desktop ->Links  */}
      <div className="hidden lg:flex items-center gap-8 pl-[20px]">
          {NAV_LINKS.map((link) => (
            <button key={link} className="nav-link" onClick={() => scrollTo(link)}>
              {link}
            </button>
          ))}
          <button
            className="btn-primary px-6 py-2.5 rounded text-[11px] tracking-widest"
            onClick={() => scrollTo("Contact")}
          >
            Book Now
          </button>
      </div>
      
      {/* mobile->hamburger */}
      <button
        className="lg:hidden bg-transparent border-0 text-gold cursor-pointer pl-[5px]"
        onClick={() => setMobileOpen((o) => !o)}
      >
        {mobileOpen ? <Icons.Close /> : <Icons.Menu />}
      </button>

      {
        mobileOpen && (
          <div className="lg:hidden bg-royal-dark/98 backdrop-blur-xl border-b border-gold/20 px-6 pb-6 mt-2">
            {
              NAV_LINKS.map((Link)=>{
                return(
                  <button
                    key={Link}
                    className="block w-full text-left py-3.5 text-sm font-semibold tracking-widest
                         uppercase bg-transparent border-x-0 border-t-0 cursor-pointer
                         transition-colors duration-200 "  
                    onClick={()=>{scrollTo(Link,()=> setMobileOpen(false))}}
                    onMouseEnter={(e) => (e.target.style.color = "var(--color-gold)")}
                    onMouseLeave={(e) => (e.target.style.color = "rgba(248,244,227,0.75)")}

                  > 
                    {Link}
                  </button>
                )
                
              })
            }
            <button
              className="btn-primary w-full mt-4 py-4 rounded text-xs tracking-widest"
              onClick={()=>{scrollTo("Contact" , ()=>setMobileOpen(false))}}
            >
              Book Your Royal Event
            </button>
            
          </div>
        )        
      }

    </div>
  )
}

export default Navbar

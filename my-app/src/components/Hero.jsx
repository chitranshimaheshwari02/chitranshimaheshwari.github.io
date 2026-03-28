import heroImage from "../assets/mp-high-court.jpg";

const Hero = () => {
  return (
    <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Madhya Pradesh High Court, Gwalior Bench"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-gold/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 h-full flex items-center">
        <div className="max-w-4xl">
          <div className="slide-in-up">
            <h1 className="text-legal-heading text-white mb-6">
              Raj Shrivastava 
              <span className="block text-gradient-gold">& Associates</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed mb-8">
              Advocates & Legal Consultants
            </p>
            <div className="fade-in-delayed">
              <p className="text-lg text-white/80 leading-relaxed max-w-2xl mb-8">
                Serving clients at various judicial and quasi-judicial adjudicatory forums, 
                primarily Hon'ble Madhya Pradesh High Court, Gwalior Bench & District & Family Court, Gwalior.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-gold">
                  Consult Now
                </button>
                <button className="btn-outline-legal text-white border-white hover:bg-white hover:text-primary">
                  Our Practice Areas
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

export default Hero;
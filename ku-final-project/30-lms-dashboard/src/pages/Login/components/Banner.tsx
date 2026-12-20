import logoKodingUp from "@/assets/images/logo-koding-up.svg";
import ImageBanner from "@/assets/images/img-banner-background.jpg";

const Banner = () => {
  return (
    <div className="border-color-bdr-default rounded-xl border">
      <div className="mb-6.5 p-16">
        <img className="mb-4" src={logoKodingUp} alt="KodingUp Logo" />
        <h3 className="text-heading-h2 mb-3">Secure Access Portal</h3>
        <p className="text-body-lg-md max-w-90">
          Continue your learning journey and master the skills that matter.
        </p>
      </div>

      <div className="relative aspect-678/450">
        <img
          className="absolute inset-0 h-full w-full rounded-b-xl object-cover"
          src={ImageBanner}
          alt="Banner Background Image"
        />
        <div className="absolute inset-0 bg-linear-to-b from-zinc-950 to-zinc-950/10" />
      </div>
    </div>
  );
};

export default Banner;

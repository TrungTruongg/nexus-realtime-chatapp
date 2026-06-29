
import BgLogin from "@/assets/bg-login.png";

const AuthLeftContent = () => {
  return (
    <section className="hidden lg:flex flex-1 min-h-screen relative items-center justify-center bg-primary overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary-container/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-tertiary-container/30 rounded-full blur-[120px]"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 px-xl max-w-2xl text-white">
        <div className="mb-md">
          <span className="font-display-lg text-display-lg tracking-tighter text-on-primary-container">
            NexusChat
          </span>
        </div>
        <h1 className="font-headline-lg text-headline-lg mb-md leading-tight">
          Connect with precision, collaborate with clarity.
        </h1>
        <p className="font-body-md text-body-md text-on-primary-container/80 mb-xl">
          The real-time communication platform designed for modern teams who
          value speed, security, and a sophisticated user experience.
        </p>

        {/* Abstract 3D Hero Graphic */}
        <div className="w-full h-96 rounded-xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700">
          <img
            src={BgLogin}
            alt="login image"
            className="w-full h-full bg-cover bg-center"
          />
        </div>
      </div>
    </section>
  );
};

export default AuthLeftContent;

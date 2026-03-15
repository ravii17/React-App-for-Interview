import { useState } from "react";
import MobileContainer from "@/components/MobileContainer";
import AppButton from "@/components/AppButton";
import FloatingInput from "@/components/FloatingInput";
import AvatarUpload from "@/components/AvatarUpload";
import { ArrowLeft, Sparkles } from "lucide-react";

type Step = "welcome" | "login" | "signup" | "profile";

const Index = () => {
  const [currentStep, setCurrentStep] = useState<Step>("welcome");

  // Form states
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirm, setSignupConfirm] = useState("");

  // Profile state
  const [profileName, setProfileName] = useState("Alex Johnson");
  const [profileEmail, setProfileEmail] = useState("alex@example.com");
  const [profilePhone, setProfilePhone] = useState("+1 555 000 0000");

  const BackHeader = ({ title, onBack }: { title: string; onBack: () => void }) => (
    <div className="flex items-center gap-3 px-6 pb-2 pt-14">
      <button onClick={onBack} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-accent transition-colors">
        <ArrowLeft className="h-5 w-5 text-foreground" />
      </button>
      <h1 className="text-xl font-bold text-foreground">{title}</h1>
    </div>
  );

  const renderWelcome = () => (
    <div className="flex flex-1 flex-col justify-between px-8 pb-12 pt-20">
      <div className="flex flex-col items-center pt-16">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary shadow-lg shadow-primary/40">
          <Sparkles className="h-10 w-10 text-primary-foreground" />
        </div>
        <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-foreground">
          Welcome
        </h1>
        <p className="text-center text-base leading-relaxed text-muted-foreground">
          Your personal space awaits.
          <br />
          Sign in or create an account to get started.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <AppButton onClick={() => setCurrentStep("login")}>Login</AppButton>
        <AppButton variant="secondary" onClick={() => setCurrentStep("signup")}>
          Sign Up
        </AppButton>
      </div>
    </div>
  );

  const renderLogin = () => (
    <div className="flex flex-1 flex-col">
      <BackHeader title="" onBack={() => setCurrentStep("welcome")} />
      <div className="flex flex-1 flex-col px-8 pb-12">
        <h2 className="mb-2 text-2xl font-bold text-foreground">Welcome Back</h2>
        <p className="mb-8 text-muted-foreground">Sign in to continue</p>

        <div className="flex flex-col gap-4">
          <FloatingInput label="Email" type="email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
          <FloatingInput label="Password" type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} />
        </div>

        <button className="mt-3 self-end text-sm font-medium text-primary">
          Forgot Password?
        </button>

        <div className="mt-auto flex flex-col gap-4 pt-8">
          <AppButton onClick={() => setCurrentStep("profile")}>Login</AppButton>
          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <button className="font-semibold text-primary" onClick={() => setCurrentStep("signup")}>
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </div>
  );

  const renderSignup = () => (
    <div className="flex flex-1 flex-col">
      <BackHeader title="" onBack={() => setCurrentStep("welcome")} />
      <div className="flex flex-1 flex-col px-8 pb-12">
        <h2 className="mb-2 text-2xl font-bold text-foreground">Create Account</h2>
        <p className="mb-8 text-muted-foreground">Fill in the details below</p>

        <div className="flex flex-col gap-4">
          <FloatingInput label="Full Name" value={signupName} onChange={(e) => setSignupName(e.target.value)} />
          <FloatingInput label="Email" type="email" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} />
          <FloatingInput label="Password" type="password" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} />
          <FloatingInput label="Confirm Password" type="password" value={signupConfirm} onChange={(e) => setSignupConfirm(e.target.value)} />
        </div>

        <div className="mt-auto flex flex-col gap-4 pt-8">
          <AppButton onClick={() => { setProfileName(signupName || "Alex Johnson"); setProfileEmail(signupEmail || "alex@example.com"); setCurrentStep("profile"); }}>
            Sign Up
          </AppButton>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <button className="font-semibold text-primary" onClick={() => setCurrentStep("login")}>
              Login
            </button>
          </p>
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="flex flex-1 flex-col">
      <BackHeader title="Account Settings" onBack={() => setCurrentStep("welcome")} />
      <div className="flex flex-1 flex-col px-8 pb-12">
        <div className="mb-6 flex flex-col items-center py-4">
          <AvatarUpload name={profileName} />
          <h3 className="mt-3 text-lg font-bold text-foreground">{profileName}</h3>
          <p className="text-sm text-muted-foreground">{profileEmail}</p>
        </div>

        <div className="flex flex-col gap-4">
          <FloatingInput label="Name" value={profileName} onChange={(e) => setProfileName(e.target.value)} />
          <FloatingInput label="Email" type="email" value={profileEmail} onChange={(e) => setProfileEmail(e.target.value)} />
          <FloatingInput label="Phone" type="tel" value={profilePhone} onChange={(e) => setProfilePhone(e.target.value)} />
        </div>

        <div className="mt-auto pt-8">
          <AppButton>Save Changes</AppButton>
        </div>
      </div>
    </div>
  );

  return (
    <MobileContainer>
      {currentStep === "welcome" && renderWelcome()}
      {currentStep === "login" && renderLogin()}
      {currentStep === "signup" && renderSignup()}
      {currentStep === "profile" && renderProfile()}
    </MobileContainer>
  );
};

export default Index;

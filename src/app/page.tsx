import { auth, configuredProviders } from "@/auth";
import { NonTraditionalHeader } from "@/components/layout/NonTraditionalHeader";
import { HeroLoginSection } from "@/components/sections/HeroLoginSection";
import { DepartmentMapSection } from "@/components/sections/DepartmentMapSection";
import { OpenSkillSection } from "@/components/sections/OpenSkillSection";
import { PlatformsCostSection } from "@/components/sections/PlatformsCostSection";
import { BrandFooter } from "@/components/sections/BrandFooter";

export default async function HomePage() {
  const session = await auth();
  const isLoggedIn = Boolean(session?.user);

  return (
    <div className="min-h-screen bg-[#E5E3DC] text-[#1E201F]">
      <NonTraditionalHeader
        isLoggedIn={isLoggedIn}
        userName={session?.user?.name}
      />

      <main id="main-content">
        <HeroLoginSection
          configuredProviders={configuredProviders}
          isLoggedIn={isLoggedIn}
          userName={session?.user?.name}
          userEmail={session?.user?.email}
        />
        <DepartmentMapSection />
        <OpenSkillSection />
        <PlatformsCostSection />
      </main>

      <BrandFooter />
    </div>
  );
}

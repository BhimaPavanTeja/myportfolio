"use client";

import { Separator } from "@/components/ui/separator";
import Image from "next/image";

export default function WorkExperience() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-12">
      <h2 className="sm:text-4xl text-3xl font-semibold mb-10">👨🏻‍💻 My Work Experience</h2>

      <div className="w-full max-w-3xl space-y-8">

        {/* Cognizant */}
        <div className="flex items-center gap-4">
          <Image
            src="https://logos-world.net/wp-content/uploads/2023/03/Cognizant-Logo.png"
            alt="cognizant Logo"
            width={48}
            height={48}
            className="rounded-xl"
          />
          <div className="flex flex-col">
            <span className="font-medium text-lg">Intern</span>
            <span className="text-muted-foreground text-sm">Mar 2026 – May 2026</span>
            <p className="text-sm text-muted-foreground">
              Built server-side applications in Core Java using the Spring Framework, with a focus on scalable, efficient backend design. 
            </p>
          </div>
        </div>
        <Separator />


         {/* Outlier.ai */}
        <div className="flex items-center gap-4">
          <Image
            src="/logos/outlier.png"
            alt="Outlier Logo"
            width={48}
            height={48}
            className="rounded-xl"
          />
          <div className="flex flex-col">
            <span className="font-medium text-lg">Frontend Expertise for AI - Outlier.ai</span>
            <span className="text-muted-foreground text-sm">May 2025 – Jun 2025</span>
            <p className="text-sm text-muted-foreground">
              Contributed to UI improvements for AI-driven platforms.
            </p>
          </div>
        </div>
        <Separator />
        
        {/* NexureTech */}
        <div className="flex items-center gap-4">
          <Image
            src="/logos/clashcode.png"
            alt="ClashCode Logo"
            width={48}
            height={48}
            className="rounded-xl"
          />
          <div className="flex flex-col">
            <span className="font-medium text-lg">Software Engineer Intern</span>
            <span className="text-muted-foreground text-sm">Nov 2024 – Jan 2025</span>
            <p className="text-sm text-muted-foreground">
              Improved UI responsiveness and collaborated on a gamified coding platform.
            </p>
          </div>
        </div>
        <Separator />

      </div>
    </div>
  );
}

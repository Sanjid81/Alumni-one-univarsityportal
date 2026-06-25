import { Sparkles, Quote, Rocket, Target } from "lucide-react";

export function JobCreatePreviewSidebar() {
    return (<div className="flex w-full flex-col gap-5 xl:w-[506px] xl:shrink-0">
      <div className="relative overflow-hidden rounded-xl border border-border bg-white p-6 shadow-sm">
        {/* Decorative background gradients */}
        <div className="absolute -right-16 -top-16 size-40 rounded-full bg-accent-blue/5 blur-2xl" />
        <div className="absolute -left-16 -bottom-16 size-40 rounded-full bg-primary-blue/5 blur-2xl" />

        <div className="relative flex flex-col gap-6">
          {/* Header Icon */}
          <div className="flex size-12 items-center justify-center rounded-xl bg-accent-blue/10 text-accent-blue">
            <Rocket className="size-6" strokeWidth={1.5} />
          </div>

          {/* Title & Motivation Message */}
          <div className="flex flex-col gap-2">
            <h3 className="text-card-title-1 text-gray-10">Empower Our Alumni Community</h3>
            <p className="text-body-2 leading-relaxed text-gray-5">
              Every job opportunity you share helps connect talented graduates with their dream careers. 
              By posting today, you are actively building a stronger, more supportive professional network 
              for our community.
            </p>
          </div>

          {/* Quote Section */}
          <div className="rounded-lg border border-border bg-surface p-4">
            <div className="flex gap-2">
              <Quote className="size-5 shrink-0 text-accent-blue rotate-180" />
              <p className="text-body-2 font-medium italic text-gray-10">
                "The best way to predict the future is to create it. Let's build it together."
              </p>
            </div>
          </div>

          {/* Bullet Points / Tips */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-blue/10 text-accent-blue">
                <Sparkles className="size-3" />
              </div>
              <span className="text-body-2 text-gray-10">Reach hundreds of qualified alumni instantly</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-blue/10 text-accent-blue">
                <Target className="size-3" />
              </div>
              <span className="text-body-2 text-gray-10">Find candidates customized for your goals</span>
            </div>
          </div>
        </div>
      </div>
    </div>);
}

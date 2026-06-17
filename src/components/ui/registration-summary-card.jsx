/**
 * @typedef {object} RegistrantAvatar
 * @property {string} src
 * @property {string} alt
 */

/**
 * @typedef {object} RegistrationSummaryCardProps
 * @property {number} total
 * @property {RegistrantAvatar[]} avatars
 * @property {string} className [optional]
 */

import { ArrowRight } from "lucide-react";
import { AvatarStack } from "@/components/ui/avatar-stack";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
export function RegistrationSummaryCard({ total, avatars, className, onViewRegistration }) {
    return (<Card className={className ?? "border border-border p-5"}>
      <h2 className="mb-6 text-card-title-1 text-gray-10">Registration Summary</h2>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-5">
          <AvatarStack avatars={avatars}/>
          <div className="flex flex-col gap-0.5">
            <p className="text-card-title-1 text-gray-10">{total}</p>
            <p className="text-body-1 text-gray-5">Total Registered</p>
          </div>
        </div>
        <Button variant="secondary" className="shrink-0 border bg-surface sm:ml-auto" onClick={onViewRegistration}>
          View Registration
          <ArrowRight className="size-icon-md" strokeWidth={1.5}/>
        </Button>
      </div>
    </Card>);
}

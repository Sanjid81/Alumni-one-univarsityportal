"use client";

import { useState } from "react";
import { Calendar, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FormSection,
  PickerField,
  TextField,
} from "@/components/ui/form-field";
import { ToggleRow } from "@/components/ui/toggle";
import type {
  NotificationToggleConfig,
  SettingsForm,
} from "@/features/settings/types";

interface SettingsFormPanelProps {
  initialForm: SettingsForm;
  notificationToggles: NotificationToggleConfig[];
}

export function SettingsFormPanel({
  initialForm,
  notificationToggles,
}: SettingsFormPanelProps) {
  const [form, setForm] = useState<SettingsForm>(initialForm);

  function updateField<K extends keyof SettingsForm>(
    key: K,
    value: SettingsForm[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="rounded-md bg-white p-8">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-stretch xl:justify-between">
        <div className="flex min-w-0 max-w-[982px] flex-1 flex-col gap-section-lg">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <h1 className="text-title-1 text-gray-10">Settings</h1>
              <p className="text-body-1 text-gray-5">
                Configure when and where your event takes place.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <FormSection title="Institutional Identity">
                <div className="flex flex-col gap-5">
                  <TextField
                    label="Institutional Name"
                    required
                    value={form.institutionalName}
                    onChange={(event) =>
                      updateField("institutionalName", event.target.value)
                    }
                  />
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <TextField
                      label="Official Name"
                      required
                      placeholder="Ex: GrameenPhone"
                      value={form.officialName}
                      onChange={(event) =>
                        updateField("officialName", event.target.value)
                      }
                    />
                    <PickerField
                      label="Founded Year"
                      required
                      value={form.foundedYear}
                      icon={<Calendar className="size-icon-md" strokeWidth={1.5} />}
                      onChange={(event) =>
                        updateField("foundedYear", event.target.value)
                      }
                    />
                  </div>
                  <TextField
                    label="Institutional Motto"
                    required
                    value={form.institutionalMotto}
                    onChange={(event) =>
                      updateField("institutionalMotto", event.target.value)
                    }
                  />
                </div>
              </FormSection>

              <FormSection title="Notification">
                <div className="flex flex-col gap-4">
                  {notificationToggles.map((toggle, index) => (
                    <ToggleRow
                      key={toggle.key}
                      label={toggle.label}
                      checked={form[toggle.key]}
                      onChange={(checked) => updateField(toggle.key, checked)}
                      showDivider={index < notificationToggles.length - 1}
                    />
                  ))}
                </div>
              </FormSection>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md border border-border bg-white px-4 py-3 text-button-1 text-gray-10 transition-colors hover:bg-neutral-grey"
            >
              Cancel
            </button>
            <Button type="button">
              <Save className="size-icon-md" strokeWidth={1.5} />
              Save Settings
            </Button>
          </div>
        </div>

        <aside className="flex w-full shrink-0 xl:w-[506px]">
          <FormSection title="System Communication" className="flex h-full w-full flex-col">
            <div className="flex flex-col gap-6">
              <TextField
                label="Official Sender Name"
                required
                placeholder="Ex: University Admin"
                onChange={(event) =>
                  updateField("officialSenderName", event.target.value)
                }
              />
              <TextField
                label="Governance Contact Email"
                required
                placeholder="Ex: admin@university.edu"
                value={form.governanceContactEmail}
                onChange={(event) =>
                  updateField("governanceContactEmail", event.target.value)
                }
              />
              <ToggleRow
                label="Automated Onboarding"
                checked={form.automatedOnboarding}
                onChange={(checked) =>
                  updateField("automatedOnboarding", checked)
                }
                showDivider={false}
              />
            </div>
          </FormSection>
        </aside>
      </div>
    </div>
  );
}

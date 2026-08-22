"use client";

import { useActionState, useEffect } from "react";
import { updateProfile } from "@/lib/user-actions";

type Profile = {
  name: string | null;
  bio: string | null;
  twitterUrl: string | null;
  instagramUrl: string | null;
  discordTag: string | null;
  twitchUrl: string | null;
  youtubeUrl: string | null;
  steamUrl: string | null;
  gamertagPc: string | null;
  gamertagPlaystation: string | null;
  gamertagXbox: string | null;
  gamertagSwitch: string | null;
  gamertagSwitch2: string | null;
};

type Props = { profile: Profile };

async function saveProfile(
  _prev: { ok: boolean; message: string } | null,
  formData: FormData,
) {
  try {
    await updateProfile(formData);
    return { ok: true, message: "Perfil atualizado" };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Falha ao salvar",
    };
  }
}

function Field({
  label,
  name,
  defaultValue,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[var(--muted)] uppercase">
        {label}
      </span>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue ?? ""}
        placeholder={placeholder}
        className="field-input"
      />
    </label>
  );
}

export function ProfileForm({ profile }: Props) {
  const [state, action, pending] = useActionState(saveProfile, null);

  useEffect(() => {
    if (!state?.ok) return;
    const t = setTimeout(() => undefined, 0);
    return () => clearTimeout(t);
  }, [state]);

  return (
    <form action={action} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nome" name="name" defaultValue={profile.name} />
        <div className="sm:col-span-2">
          <label className="block">
            <span className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[var(--muted)] uppercase">
              Bio
            </span>
            <textarea
              name="bio"
              rows={3}
              defaultValue={profile.bio ?? ""}
              placeholder="Conte um pouco sobre você e o que joga…"
              className="field-input resize-y"
            />
          </label>
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.12em] text-[var(--accent)] uppercase">
          Redes sociais
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Twitter / X"
            name="twitterUrl"
            defaultValue={profile.twitterUrl}
            placeholder="https://x.com/voce"
          />
          <Field
            label="Instagram"
            name="instagramUrl"
            defaultValue={profile.instagramUrl}
            placeholder="https://instagram.com/voce"
          />
          <Field
            label="Discord"
            name="discordTag"
            defaultValue={profile.discordTag}
            placeholder="usuario#0000"
          />
          <Field
            label="Twitch"
            name="twitchUrl"
            defaultValue={profile.twitchUrl}
            placeholder="https://twitch.tv/voce"
          />
          <Field
            label="YouTube"
            name="youtubeUrl"
            defaultValue={profile.youtubeUrl}
            placeholder="https://youtube.com/@voce"
          />
          <Field
            label="Steam"
            name="steamUrl"
            defaultValue={profile.steamUrl}
            placeholder="https://steamcommunity.com/id/voce"
          />
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.12em] text-[var(--accent)] uppercase">
          Gamertags
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="PC"
            name="gamertagPc"
            defaultValue={profile.gamertagPc}
            placeholder="Steam / Epic / etc."
          />
          <Field
            label="PlayStation (PSN)"
            name="gamertagPlaystation"
            defaultValue={profile.gamertagPlaystation}
          />
          <Field
            label="Xbox"
            name="gamertagXbox"
            defaultValue={profile.gamertagXbox}
          />
          <Field
            label="Switch"
            name="gamertagSwitch"
            defaultValue={profile.gamertagSwitch}
            placeholder="Nintendo Account"
          />
          <Field
            label="Switch 2"
            name="gamertagSwitch2"
            defaultValue={profile.gamertagSwitch2}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className="hud-btn-primary">
          {pending ? "Salvando…" : "Salvar perfil"}
        </button>
        {state && (
          <p
            className={`text-sm ${state.ok ? "text-[var(--accent)]" : "text-red-300"}`}
          >
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}

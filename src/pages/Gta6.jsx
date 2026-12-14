import SEO from "../components/SEO";
import gta6Logo from "../assets/gta6-logo.png";

import AtAGlance from "../components/gta6/AtAGlance";
import Clips from "../components/gta6/Clips";
import CommunitySection from "../components/gta6/CommunitySection";
import Faq from "../components/gta6/Faq";
import GuideBrowser from "../components/gta6/GuideBrowser";
import JumpNav from "../components/gta6/JumpNav";
import NewsList from "../components/gta6/NewsList";
import PatchTimeline from "../components/gta6/PatchTimeline";
import ToolsSection from "../components/gta6/ToolsSection";
import { DiscordButton } from "../components/gta6/ui";

import {
  AT_A_GLANCE,
  COMMUNITY,
  DISCORD_URL,
  FAQ,
  GUIDE_SECTIONS,
  LAST_UPDATED,
  MAPS,
  NAV,
  NEWS,
  OFFICIAL,
  PATCHES,
  PATCH_NOTES_URL,
  PRESS,
  REGIONS,
  SHORTS,
  TOOLS,
} from "../data/gta6";

export default function Gta6() {
  return (
    <div className="relative">
      <SEO
        title="GTA 6 Hub: Maps, Guides, Patch Notes and News"
        description="Everything for GTA VI in one place: interactive maps of Leonida, walkthroughs, collectibles, trophies, the latest patch notes and official Rockstar news."
        image="/images/share-image-v2.jpg"
        path="/gta6"
      />

      {/* background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-vice-pink/15 via-transparent to-vice-cyan/10" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:py-16">
        {/* HERO */}
        <section className="pt-6 text-center sm:pt-0">
          <img
            src={gta6Logo}
            alt="GTA VI"
            className="mx-auto h-32 w-auto object-contain drop-shadow-[0_0_30px_var(--color-vice-pink-glow)] sm:h-52"
          />
          <h1 className="mt-4 text-2xl font-extrabold tracking-wide text-accent sm:text-4xl">
            THE GTA VI HUB
          </h1>
          <p className="mt-2 text-sm tracking-widest text-text-main/80 sm:text-base">
            MAPS - GUIDES - PATCHES - NEWS
          </p>
          <p className="mt-3 text-xs text-text-main/50">Updated {LAST_UPDATED}</p>
        </section>

        <JumpNav items={NAV} />

        <div className="mt-12 space-y-16">
          <AtAGlance items={AT_A_GLANCE} />
          <ToolsSection tools={TOOLS} discordUrl={DISCORD_URL} />
          <GuideBrowser maps={MAPS} regions={REGIONS} guideSections={GUIDE_SECTIONS} />
          <PatchTimeline patches={PATCHES} notesUrl={PATCH_NOTES_URL} />
          <NewsList news={NEWS} press={PRESS} />
          <Clips ids={SHORTS} />
          <Faq items={FAQ} />
          <CommunitySection community={COMMUNITY} official={OFFICIAL} />

          {/* CTA */}
          <section className="rounded-2xl border border-dashed border-accent/40 bg-locked p-8 text-center">
            <p className="text-lg font-extrabold tracking-wide text-accent">
              OPERATIVE TOOLS FOR VI: INCOMING
            </p>
            <p className="mt-2 text-text-main/70">
              Our own guides and tools are on the way. Join the Discord to see
              them first.
            </p>
            <DiscordButton href={DISCORD_URL} className="mt-6" />
          </section>

          {/* DISCLAIMER */}
          <p className="text-center text-xs leading-relaxed text-text-main/50">
            Unofficial fan page. Not affiliated with Rockstar Games or Take-Two
            Interactive. Grand Theft Auto VI and its artwork are © Rockstar
            Games. Linked maps and guides come from independent community sites
            (myGTA, GTABase, PowerPyx, Conquest Capped, GTA Boss and others) and
            the GTA Wiki on Fandom.
          </p>
        </div>
      </div>
    </div>
  );
}
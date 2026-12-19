
import {
  Heart,
  Dna,
  FlaskConical,
  Wallet,
  Microscope,
  Users,
  ExternalLink,
  BookOpen,
} from "lucide-react";

import {
  resourceCategories,
} from "../../data/educationalResources";

import type {
  EducationalResource,
  ResourceCategory,
} from "../../data/educationalResources";

const categoryStyles = {
  "womens-health": {
    icon: Heart,
    background: "#f3e4eb",
    color: "#79536f",
  },
  "fertility-science": {
    icon: Dna,
    background: "#e9deed",
    color: "#59354e",
  },
  "ivf-treatment": {
    icon: FlaskConical,
    background: "#e5e5f1",
    color: "#514b78",
  },
  "financial-resources": {
    icon: Wallet,
    background: "#e4ece3",
    color: "#49624f",
  },
  "scientific-literature": {
    icon: Microscope,
    background: "#e8e1f1",
    color: "#5d4b79",
  },
  "support-organizations": {
    icon: Users,
    background: "#eee7dc",
    color: "#756044",
  },
};

interface ResourceCardProps {
  resource: EducationalResource;
}

export default function ResourceCard({
  resource,
}: ResourceCardProps) {

  const category = resourceCategories.find(
    (item) => item.id === resource.category
  );

  const style =
    categoryStyles[resource.category as ResourceCategory];

  const Icon = style?.icon ?? BookOpen;

  return (
    <article className="flex h-full min-w-0 flex-col rounded-3xl border border-[#e3dce3] bg-white p-6 shadow-sm transition-colors hover:border-[#bda4bc]">

      {/* CATEGORY ICON */}

      <div className="flex items-start justify-between gap-3">

        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
          style={{
            backgroundColor: style?.background ?? "#e9deed",
            color: style?.color ?? "#59354e",
          }}
        >
          <Icon
            className="h-6 w-6"
            aria-hidden="true"
          />
        </div>

        {resource.featured && (
          <span className="rounded-full bg-[#f3edf4] px-3 py-1.5 text-xs font-medium text-[#69445f]">
            Featured
          </span>
        )}

      </div>

      {/* RESOURCE INFORMATION */}

      <p
        className="mt-5 text-xs font-semibold uppercase tracking-wider"
        style={{
          color: style?.color ?? "#59354e",
        }}
      >
        {category?.label}
      </p>

      <h3 className="mt-3 break-words text-xl font-semibold leading-snug text-[#302633]">
        {resource.title}
      </h3>

      <p className="mt-3 text-sm font-medium leading-relaxed text-[#79536f]">
        {resource.organization}
      </p>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-[#6f606d]">
        {resource.description}
      </p>

      {/* RESOURCE TYPE AND AUDIENCE */}

      <div className="mt-5 flex flex-wrap gap-2">

        <span className="rounded-full border border-[#e4dce5] bg-[#f7f3f7] px-3 py-1.5 text-xs font-medium text-[#59354e]">
          {resource.type}
        </span>

        {resource.audience.map((audience) => (
          <span
            key={audience}
            className="rounded-full bg-[#f3efeb] px-3 py-1.5 text-xs text-[#6f606d]"
          >
            {audience}
          </span>
        ))}

      </div>

      {/* EXTERNAL RESOURCE LINK */}

      <div className="mt-6 border-t border-[#e6dfe6] pt-5">

        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${resource.title} (opens in a new tab)`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#69445f] transition-colors hover:text-[#302633] hover:underline"
        >
          Visit resource

          <ExternalLink
            className="h-4 w-4 shrink-0"
            aria-hidden="true"
          />

        </a>

        <p className="mt-2 text-xs text-[#6f606d]">
          External website · Opens in a new tab
        </p>

      </div>

    </article>
  );
}

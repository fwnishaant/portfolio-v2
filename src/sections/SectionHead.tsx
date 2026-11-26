import type { SiteContent } from "@/content/types";

type Copy = SiteContent["sections"][keyof SiteContent["sections"]];

export function SectionHead({ copy, id }: { copy: Copy; id: string }) {
  return (
    <div className="head rv">
      <p className="eyebrow">
        <b>{copy.index}</b> / {copy.label}
      </p>
      <div>
        <h2 id={`${id}-title`}>{copy.title}</h2>
        {copy.lead && <p className="lead">{copy.lead}</p>}
      </div>
    </div>
  );
}

import Guide, { guideMetadata } from "@/components/Guide";

export const metadata = guideMetadata(2);
export default function Page() { return <Guide index={2} />; }

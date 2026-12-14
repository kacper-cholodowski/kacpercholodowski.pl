import Guide, { guideMetadata } from "@/components/Guide";

export const metadata = guideMetadata(10);
export default function Page() { return <Guide index={10} />; }

import Guide, { guideMetadata } from "@/components/Guide";

export const metadata = guideMetadata(3);
export default function Page() { return <Guide index={3} />; }

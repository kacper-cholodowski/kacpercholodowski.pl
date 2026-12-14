import Guide, { guideMetadata } from "@/components/Guide";

export const metadata = guideMetadata(5);
export default function Page() { return <Guide index={5} />; }

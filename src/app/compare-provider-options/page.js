import LiveAgentConnectClassic from '@/components/LiveAgentConnectClassic';
import { SITE } from '@/lib/site';

export const metadata = {
  title: `Compare Provider Options | ${SITE.brandFull}`,
  description: `Call now and we'll walk you through your options with ${SITE.brandFull} — an independent comparison and referral service, not owned or controlled by any carrier.`,
};

export default function Page() {
  return <LiveAgentConnectClassic disclosure={SITE.comparePageDisclosure} showAddress />;
}

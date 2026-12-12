'use client';

import Image from 'next/image';
import Link from 'next/link';
import HideLiveChat from '@/components/HideLiveChat';
import { SITE } from '@/lib/site';

function PhoneIcon({ className }) {
  return (
    <svg viewBox="0 0 512 512" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z" />
    </svg>
  );
}

function EnvelopeIcon({ className }) {
  return (
    <svg viewBox="0 0 512 512" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z" />
    </svg>
  );
}

const desktopCardBase =
  'flex min-h-[56vh] w-[42%] flex-col items-center justify-center rounded-[18px] px-6 py-8';
const desktopCardHeading =
  'mt-4 max-w-[70%] text-center font-poppins text-[32px] font-bold capitalize leading-[38px]';

export default function LiveAgentConnect({ disclosure, showAddress = false, headerLabel }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111111] pb-[96px] md:pb-0">
      <HideLiveChat />

      {/* Top notice bar */}
      <div className="bg-[#141414] px-3.5 py-2.5 text-center text-[12px] leading-[1.4] text-[#f3f3f3]">
        {SITE.referralDisclosure}
      </div>

      {/* Header */}
      <header className="flex items-center justify-between border-b border-[#e6e6e6] bg-white px-4 py-3.5 md:px-8">
        {headerLabel ? (
          <span className="text-[15px] font-bold text-[#111111] md:text-[18px]">{headerLabel}</span>
        ) : (
          <Link href="/" className="inline-flex items-center shrink-0">
            <Image
              src="/images/logo.png"
              alt={`${SITE.brandFull} logo`}
              width={160}
              height={84}
              className="h-9 w-auto brightness-0 md:h-11"
              priority
            />
          </Link>
        )}
        <a
          href={`tel:${SITE.phoneTel}`}
          className="whitespace-nowrap rounded-[6px] bg-[#141414] px-3.5 py-2.5 text-[14px] font-bold text-white transition hover:bg-black md:px-5 md:text-[15px]"
        >
          {SITE.phoneDisplay}
        </a>
      </header>

      {/* Mobile View */}
      <div className="mx-auto w-full max-w-[480px] flex-1 px-4 py-[18px] md:hidden">
        <section className="rounded-[18px] bg-[#121212] px-[22px] py-[28px] text-white">
          <h1 className="mb-6 font-poppins text-[26px] font-bold leading-[1.22] text-white">
            How Would You Prefer To Connect With Us For Cable, Internet Services, And Assistance?
          </h1>

          <p className="mb-4 text-[19px] font-semibold text-[#f5f5f5]">
            Speak With A Human Agent
          </p>

          <a
            href={`tel:${SITE.phoneTel}`}
            className="mb-7 flex w-full items-center justify-center gap-2 rounded-[8px] bg-white px-[18px] py-3.5 text-[19px] font-extrabold text-[#111111] transition hover:bg-[#f2f2f2]"
          >
            <PhoneIcon className="h-[18px] w-[18px] shrink-0 text-[#111111]" />
            <span>{SITE.phoneDisplay}</span>
          </a>

          <h2 className="mb-1.5 text-[22px] font-bold text-white">Send A Message</h2>
          <Link
            href="/contact"
            className="inline-block text-[16px] text-[#d4d4d4] underline-offset-4 hover:text-white hover:underline"
          >
            Contact Form
          </Link>
        </section>

        {headerLabel && (
          <div className="mt-6 flex w-full justify-center">
            <Link href="/" className="inline-flex justify-center">
              <Image
                src="/images/logo.png"
                alt={`${SITE.brandFull} logo`}
                width={320}
                height={169}
                className="h-auto w-[150px] brightness-0"
              />
            </Link>
          </div>
        )}

        <div className="mt-6 w-full">
          <p className="text-center text-[11px] leading-relaxed text-[#525252]">{disclosure}</p>
          {showAddress && (
            <p className="mt-2.5 text-center text-[11px] text-[#525252]">
              {SITE.addressLine1}, {SITE.addressLine2}
            </p>
          )}
        </div>
      </div>

      {/* Desktop View */}
      <div className="mx-auto hidden w-full max-w-[1340px] flex-1 flex-col px-6 py-[36px] md:flex">
        <div className="flex w-full flex-col items-center">
          <h1 className="max-w-[68%] text-center font-poppins text-[42px] font-bold capitalize leading-[52px] text-[#111111]">
            How would you prefer to connect with us for Cable, Internet Services, and Assistance?
          </h1>
          <span className="mt-4 block h-[3px] w-[88px] rounded-full bg-[#141414]" />
        </div>

        <div className="mt-10 flex w-full flex-wrap justify-center gap-x-[24px] gap-y-6">
          <div className={`${desktopCardBase} bg-[#121212] text-white shadow-[0_8px_24px_rgba(0,0,0,0.16)]`}>
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
              <PhoneIcon className="h-8 w-8 text-white" />
            </div>
            <h2 className={`${desktopCardHeading} text-white`}>Speak With A Human Agent</h2>
            <span className="mt-3 block h-[2.5px] w-[14%] bg-white/30" />
            <a
              href={`tel:${SITE.phoneTel}`}
              className="mt-6 inline-flex w-[64%] items-center justify-center gap-3 rounded-[8px] bg-white px-4 py-3 font-montserrat text-[20px] font-semibold text-[#111111] transition hover:bg-[#f2f2f2]"
            >
              <PhoneIcon className="h-5 w-5 shrink-0 text-[#111111]" />
              <span>{SITE.phoneDisplay}</span>
            </a>
          </div>

          <div className={`${desktopCardBase} border-2 border-[#141414] bg-white text-[#111111]`}>
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#141414]/10">
              <EnvelopeIcon className="h-8 w-8 text-[#111111]" />
            </div>
            <h2 className={`${desktopCardHeading} text-[#111111]`}>Send a message</h2>
            <span className="mt-3 block h-[2.5px] w-[14%] bg-[#141414]/25" />
            <Link
              href="/contact"
              className="mt-6 inline-flex w-[64%] items-center justify-center gap-3 rounded-[8px] border-2 border-[#141414] bg-[#141414] px-4 py-3 font-montserrat text-[20px] font-semibold text-white transition hover:bg-black"
            >
              <EnvelopeIcon className="h-5 w-5 shrink-0 text-white" />
              <span>Contact Form</span>
            </Link>
          </div>
        </div>

        {headerLabel && (
          <div className="mt-8 flex w-full justify-center">
            <Link href="/" className="inline-flex justify-center">
              <Image
                src="/images/logo.png"
                alt={`${SITE.brandFull} logo`}
                width={320}
                height={169}
                className="h-auto w-[190px] brightness-0"
              />
            </Link>
          </div>
        )}

        <div className="mt-auto w-full pt-8">
          <p className="mx-auto max-w-3xl text-center text-[12px] leading-relaxed text-[#525252]">
            {disclosure}
          </p>

          {showAddress && (
            <>
              {/*
                Kept in the markup but visually hidden, mirroring the reference site's
                agent pages. Do not "fix" the hidden class — it is intentional.
              */}
              <nav aria-label="Legal" className="hidden">
                <ul>
                  {SITE.legalLinks.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href}>{item.name}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <p className="mt-3 text-center text-[12px] text-[#525252]">
                {SITE.addressLine1}, {SITE.addressLine2}
              </p>
            </>
          )}
        </div>
      </div>

      {/* Mobile Sticky Bottom CTA */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e5e5e5] bg-white/95 px-3.5 py-2.5 backdrop-blur md:hidden">
        <a
          href={`tel:${SITE.phoneTel}`}
          className="mx-auto block max-w-[480px] rounded-[12px] bg-[#141414] px-4 py-3 text-center text-white"
        >
          <div className="flex items-center justify-center gap-2 text-[19px] font-extrabold leading-[1.25]">
            <PhoneIcon className="h-[17px] w-[17px] shrink-0 text-white" />
            <span>Talk to a Live Agent Today</span>
          </div>
          <div className="mt-1 text-[13px] text-[#e5e5e5]">
            <span className="mr-1 text-[#22c55e]">&bull;</span>
            Avg. wait time Under 20 seconds &middot; {SITE.phoneDisplay}
          </div>
        </a>
      </div>
    </div>
  );
}

import React from 'react';
import {
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  CorporateCard,
  PageHeaderBanner,
  SectionReveal,
} from '../components/CorporateMotion';
import {
  GoogleContactsPanel,
  SendMessageForm,
  WhatsAppCtaButton,
} from '../components/SharedWidgets';
import {
  GitHubLogo,
  InstagramLogo,
  LinkedInLogo,
} from '../components/TechIcons';
import { EDUCATION_DATA, HARSH_PROFILE } from '../data/portfolioData';

export const ContactPage: React.FC = () => {
  return (
    <div>
      <PageHeaderBanner
        title="Contact & Professional Profiles"
        subtitle="Available for software engineering internships, full-stack web development projects, and technical collaboration in Pune or remote environments."
      >
        <WhatsAppCtaButton label="Chat on WhatsApp" size="md" />
      </PageHeaderBanner>

      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Direct Corporate Contact Card */}
            <SectionReveal className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-[#102A43] text-white p-7 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <p className="font-mono text-xs text-blue-300">
                    Direct Channels
                  </p>
                  <h2 className="font-display text-2xl font-bold mt-1">
                    {HARSH_PROFILE.fullName}
                  </h2>
                  <p className="text-xs text-slate-200 mt-1">
                    {HARSH_PROFILE.headline} · {EDUCATION_DATA.degree}
                  </p>
                </div>

                <div className="space-y-4 pt-3 border-t border-white/15 text-sm">
                  <a
                    href={`mailto:${HARSH_PROFILE.email}`}
                    className="flex items-start gap-3 text-slate-100 hover:text-blue-200 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-mono text-blue-200 uppercase tracking-wider">
                        Email
                      </p>
                      <p className="font-medium break-all">
                        {HARSH_PROFILE.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`tel:${HARSH_PROFILE.phone.replace(/\s+/g, '')}`}
                    className="flex items-start gap-3 text-slate-100 hover:text-blue-200 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-mono text-blue-200 uppercase tracking-wider">
                        Phone
                      </p>
                      <p className="font-medium tabular-nums">
                        {HARSH_PROFILE.phone}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 text-slate-100">
                    <MapPin className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-mono text-blue-200 uppercase tracking-wider">
                        Location
                      </p>
                      <p className="font-medium">{HARSH_PROFILE.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-slate-100">
                    <Globe className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-mono text-blue-200 uppercase tracking-wider">
                        Languages
                      </p>
                      <p className="font-medium">
                        {HARSH_PROFILE.languages.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social & Messaging Profiles */}
                <div className="pt-4 border-t border-white/15 space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-blue-200">
                    Verified Social Platforms
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={HARSH_PROFILE.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-white/8 hover:bg-white/16 border border-white/12 text-xs font-semibold text-white transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <LinkedInLogo className="w-4 h-4 text-blue-300" />
                        <span>LinkedIn</span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                    </a>

                    <a
                      href={HARSH_PROFILE.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-white/8 hover:bg-white/16 border border-white/12 text-xs font-semibold text-white transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <GitHubLogo className="w-4 h-4 text-white" />
                        <span>GitHub</span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                    </a>

                    <a
                      href={HARSH_PROFILE.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-white/8 hover:bg-white/16 border border-white/12 text-xs font-semibold text-white transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <InstagramLogo className="w-4 h-4 text-blue-200" />
                        <span>Instagram</span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                    </a>

                    <WhatsAppCtaButton
                      label="WhatsApp"
                      size="sm"
                      className="w-full justify-between"
                    />
                  </div>
                </div>
              </div>
            </SectionReveal>

            {/* Right Column: Email Inquiry Form & Google Contacts Save */}
            <div className="lg:col-span-7 space-y-6">
              <CorporateCard className="rounded-2xl bg-white border border-[#D9E2EC] p-6 sm:p-8 shadow-2xs space-y-4">
                <div>
                  <p className="font-mono text-xs font-medium text-[#2563EB]">
                    Email Inquiry
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#102A43] mt-1">
                    Send a Direct Message
                  </h2>
                  <p className="text-xs sm:text-sm text-[#486581] mt-1">
                    Draft an inquiry straight to {HARSH_PROFILE.email} or start an instant WhatsApp conversation.
                  </p>
                </div>
                <SendMessageForm />
              </CorporateCard>

              <GoogleContactsPanel />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
